
require('dotenv').config();
const Stripe = require('stripe');
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const path = require('path');
const app = express();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

const fs = require('fs');
const isProduction = process.env.NODE_ENV === 'production';

function getClientUrl(req) {
  if (process.env.CLIENT_URL) {
    return process.env.CLIENT_URL.replace(/\/$/, '');
  }
  if (isProduction) {
    return 'https://corebyte-tmf2.onrender.com';
  }
  return req.headers.origin || 'http://localhost:5173';
}

// CORS and body-parser middleware
const allowedOrigins = [
  'https://corebyte-tmf2.onrender.com',
  'http://localhost:5173',
];

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error(`CORS not allowed for origin: ${origin}`));
    },
    credentials: true,
  })
);

//connect to mongoDB database 
const mongoURI = process.env.MONGO_URI;
mongoose.connect(mongoURI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log('MongoDB connection error: ', err));

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    inStock: {
    type: Number,
    default: 20,
    min: 0,
    },
    imageUrl: {
      type: String,
      default: '',
      trim: true,
    },
    brand: {
      type: String,
      default: '',
      trim: true,
    },
    description: {
      type: String,
      default: ''
    },
    discount: {
      type: String,
      default: null
    }
  },
  { _id: true }
);

const categorySchema = new mongoose.Schema({
name: {
      type: String,
      required: true,
      trim: true,
      unique: true,
    },
    slug: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
    imageUrl: {
      type: String,
      required: true,
      trim: true,
    },
    products: {
      type: [productSchema],
      default: [],
    },
}, { timestamps: true });

// create the backbone structure of an order
const orderSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true,
    trim: true,
  },
  lastName: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
  },
  address: {
    type: String,
    required: true,
  },
  cart: {
    type: [productSchema],
    default: [],
  },
  totalAmount: {
    type: Number,
    required: true,
  },
  paymentStatus: {
    type: String,
    default: 'paid',
  },
  stripeSessionId: {
    type: String,
    unique: true,
    sparse: true,
  },
});
// create a collection Orders in database
const Order = mongoose.model('Order', orderSchema);

const querySchema = new mongoose.Schema({
name: {
  type: String,
  required: [true, "Name is required"],
  trim: true, 
},
email: {
  type: String,
  required: [true, "Email is required"],
},
phonenumber: {
  type: String,
  required: [true, "Phone number is required"],
},
question: {
      type: String,
      required: [true, "Question is required"],
      trim: true,
      maxlength: [2000, "Question is too long"],
    },
}, { timestamps: true } )

const Query = mongoose.model('query', querySchema);

const Category = mongoose.model('category', categorySchema);

// read incoming http requests as JSON format
app.use(express.json());

//GET all productcategories
app.get('/products', async (req, res) => {
  try {
    const categories = await Category.find().lean();
    res.status(200).json(categories);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/products/:productname', async (req, res) => {
try {
  const decodedName = decodeURIComponent(req.params.productname || "").trim();
  const category = await Category.findOne({ "products.name": decodedName });
  
  if (!category) {
    return res.status(404).json({message: "404 - Not found on server"});
  }
  const productt = (category.products || []).find((item) => (item.name || "").trim() === decodedName);

  if (!productt) {
    return res.status(404).json({ message: "404 - product not found on server"})
  }

  return res.json(productt);

}
catch (err) {
  res.status(500).json({ error: err.message })
}
});

//GET 
app.get('/products/:slug', async (req, res) => {

  try {
    const product = await Category.findOne({ slug: req.params.slug });
    if (!product) return res.status(404).json({message: "Not found"});
    res.json(product);
  }

  catch (err) {
    res.status(500).json({ error: err.message});
  }
})

//PUT update product in existing category
app.put('/product/changeproductdata/:slug', async (req, res) => {

try {

const CategoryFound = await Category.findOne({ slug: req.params.slug });

const allProducts = [];
  
for (let i = 0; i < CategoryFound.products.length; i++) {

  const currentProduct = CategoryFound.products[i];

  if (currentProduct.name.trim().toLowerCase() === req.body.name.trim().toLowerCase()) 
    {
       const updatedProduct = {
          ...currentProduct.toObject(),
          ...req.body}
        allProducts.push(updatedProduct);
    }
    else {
        allProducts.push(currentProduct);
    }

}

const categoryToUpdate = await Category.findOneAndUpdate(
  { slug: req.params.slug }, //filter to find the right category in the database
  { $set: {products: allProducts} }, // Fields to modify
  { new: true, runValidators: true } // optional , return updated document and validate
)  
res.status(200).json(categoryToUpdate);
}  

catch (err) {
  res.status(500).json({message: err.message});
}
});

//PUT update category 
app.put('/products/:slug', async (req, res) => {

try {
const updatedCategory = await Category.findOneAndUpdate(
  {slug: req.params.slug},
  {$set: req.body},
  {new: true, runValidators: true}
);
if (!updatedCategory) {
  return res.status(404).json({message: "404 - Not Found"});
}
res.status(200).json(updatedCategory);
}
catch (err) {
res.status(500).json({error: err.message});
}
});

//POST add new product to existing category
app.post('/products/newproduct/:categoryname', async (req, res) => {
try
{const decodedname = decodeURIComponent(req.params.categoryname || "").trim();
const updatedCategory = await Category.findOne({ name: decodedname });
const addedProduct = req.body; 

if (!updatedCategory)
{
  return res.status(404).json({ message: "404 - Not found"});
}
    if (!addedProduct || Object.keys(addedProduct).length === 0) {
      return res.status(400).json({ message: 'Product data is required' });
    }

updatedCategory.products.push(addedProduct);

await updatedCategory.save();

return res.status(201).json({
      message: 'Product added successfully',
      category: updatedCategory,
    });}
  
catch (error) {
    console.error('Error adding product:', error);
    return res.status(500).json({ message: 'Server error' });
  }

});

//POST Add new category
app.post('/products/newcategory', async (req, res) => {

  try {
    const newCategory = new Category(req.body);
    await newCategory.save();
    res.status(201).json(newCategory);
  } 
  
  catch (err) {
    // Ako kategorija sa tim imenom već postoji (unique: true)
    if (err.code === 11000) {
      return res.status(400).json({ error: 'Category with this name already exists' });
    }
    // Ako fali neko obavezno polje (npr. imageUrl ili name)
    if (err.name === 'ValidationError') {
      return res.status(400).json({ error: err.message });
    }

    res.status(500).json({ error: err.message });
  }

})

// For creating payment requests
app.post('/payment-request', async (req, res) => {
  //extract and get data from the request
  const clientUrl = getClientUrl(req);
  const { firstName, lastName, email, address, cart } = req.body;

  // if some field is empty or cart is empty server returns bad client request - server status 400
  if (!firstName || !lastName || !email || !address || !Array.isArray(cart) || cart.length === 0) {
    return res.status(400).json({ error: 'Missing user input or empty cart' });
  }

  
  const categories = await Category.find();

for (let i = 0; i < cart.length; i++) {
  const item = cart[i];
  const itemName = (item.name || '').trim().toLowerCase();
  let foundProduct = null;

  for (let c = 0; c < categories.length; c++) {
    const products = categories[c].products || [];

    for (let p = 0; p < products.length; p++) {
      const dbProductName = (products[p].name || '').trim().toLowerCase();
      if (dbProductName && dbProductName === itemName) {
        foundProduct = products[p];
        break;
      }
    }

    if (foundProduct) break;
  }

  if (!foundProduct) {
    return res.status(404).json({ error: `The product ${item.name} was not found` });
  }

  if (Number(item.quantity) > foundProduct.inStock) {
    const stockMessage =
  foundProduct.inStock > 0
    ? `there are only ${foundProduct.inStock} left`
    : `it is currently out of stock`;

return res.status(400).json({
  error: `The product ${foundProduct.name} is not available in store; ${stockMessage}`,
});
  }
}
  //map all items in cart, set currency to SEK, sum up the price to Öre, cents for stripe how it expects it
  const lineItems = cart.map((item) => ({
    price_data: {
      currency: 'sek',
      product_data: { name: item.name },
      unit_amount: Math.round(item.price * 100),
    },
    quantity: item.quantity,
  }));
  //A payment request is sent to stripe server containing all data of the user
  try {
    const session = await stripe.checkout.sessions.create({
      allowed_payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      customer_email: email,
      metadata: {
        firstName,
        lastName,
        email,
        address,
        cart: JSON.stringify(cart),
      },
      success_url: `${clientUrl}/payment-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${clientUrl}/payment-cancel`,
    });
    // with this code our backend replies to frontend with id of the payment session and session.url is the url created by stripe and proceeded to customer that is rerouted
    res.json({ sessionId: session.id, url: session.url });
    //if any error occurs or program did not fullfil for some reason its code server returns status code 500 with message "Error creating checkout session"
  } catch (err) {
    console.error('Error creating checkout session:', err);
    res.status(500).json({ error: 'Error creating checkout session' });
  }
});

// if payment is succesful /confirm-order API endpoint is called so an order is saved to the database
/* Prima sessionId od frontenda (sa /payment-success stranice).

Kod Stripea provjerava sesiju (stripe.checkout.sessions.retrieve(sessionId)) i gleda da li je payment_status === 'paid'.

Provjerava u MongoDB-u da li već postoji Order sa tim stripeSessionId (da ne napravi duplikat).

Ako ne postoji, pravi novi Order (sa totalAmount / 100 nazad u krunama), snima ga preko .save() i vraća 201.*/
app.post('/confirm-order', async (req, res) => {
  const { sessionId } = req.body;

  if (!sessionId) {
    return res.status(400).json({ error: 'Missing sessionId' });
  }

  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId);

    if (session.payment_status !== 'paid') {
      return res.status(400).json({ error: 'Payment not completed' });
    }

    const existingOrder = await Order.findOne({ stripeSessionId: session.id });
    if (existingOrder) {
      return res.status(200).json({ message: 'Order already saved', order: existingOrder });
    }

    let parsedCart = [];
    if (session.metadata?.cart) {
      try {
        parsedCart = JSON.parse(session.metadata.cart);
      } catch (e) {
        parsedCart = [];
      }
    }

    const order = new Order({
      firstName: session.metadata?.firstName || '',
      lastName: session.metadata?.lastName || '',
      email: session.metadata?.email || session.customer_details?.email || '',
      address: session.metadata?.address || '',
      cart: parsedCart,
      totalAmount: session.amount_total ? session.amount_total / 100 : 0,
      paymentStatus: 'paid',
      stripeSessionId: session.id,
    });

    const savedOrder = await order.save();
    console.log('Order saved to MongoDB:', savedOrder._id);

    for (let i = 0; i < parsedCart.length; i++) {
      const item = parsedCart[i];
      const qty = Number(item.quantity) || 0;
      const targetName = (item.name || '').trim();

      if (!targetName || qty <= 0) continue;

      const updatedCategory = await Category.findOneAndUpdate(
        {
          products: {
            $elemMatch: {
              name: targetName,
              inStock: { $gte: qty },
            },
          },
        },
        {
          $inc: { 'products.$[prod].inStock': -qty },
        },
        {
          arrayFilters: [{ 'prod.name': targetName, 'prod.inStock': { $gte: qty } }],
          new: true,
        }
      );

      console.log('Item:', targetName, 'Qty:', qty, 'Updated:', Boolean(updatedCategory));

      if (!updatedCategory) {
        console.warn(`Could not decrement stock for "${targetName}" (qty: ${qty})`);
      }
    }

    res.status(201).json({ message: 'Order saved', order: savedOrder });
  } catch (err) {
    console.error('Error confirming order:', err);
    res.status(500).json({ error: 'Failed to confirm order' });
  }
});

app.post('/products/send-query', async (req, res) => {
try {
const newQuery = new Query(req.body); //retrieve data from request body from frontend
await newQuery.save(); // save query to database
res.status(201).json(newQuery);
}
catch (err) {
res.status(500).json({ error: err.message });
}
});

// 2. Static + SPA catch-all uvijek na kraju
const buildPath = path.join(__dirname, '../client/dist');
if (fs.existsSync(path.join(buildPath, 'index.html'))) {
  app.use(express.static(buildPath));
  app.get('/{*splat}', (req, res) => {
    res.sendFile(path.join(buildPath, 'index.html'));
  });
}

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));