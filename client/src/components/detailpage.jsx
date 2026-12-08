import React, { useContext, useEffect, useState } from "react";
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import "../css/detailpage.css";
import { BsCart3, BsHeart, BsBell, BsTrash, BsArrowLeftRight, BsShare, BsCardChecklist, BsStarFill, BsInfoCircleFill, BsShop,
  BsShopWindow,
  BsBoxSeam,
  BsCheckCircleFill,
  BsCheck2Circle,
  BsBagCheckFill,
  BsBuildingCheck,
  BsGeoAltFill,
  BsExclamationTriangleFill,
  BsExclamationCircleFill,
  BsClockHistory,
  BsHourglassSplit,
  BsLightningChargeFill, } from 'react-icons/bs';
import { GlobalContext } from "../services/Globalprovider";
import { Toast, ToastContainer } from "react-bootstrap";

const Detailpage = () => {
const { productname } = useParams();
const API_URL = "https://corebyte-tmf2.onrender.com/products";
const [product, setProduct] = useState(null);
const [loading, setLoading] = useState(true);
const [Added, setAdded] = useState("");
const [error, setError] = useState("");
const [isInBasket ,setIsInBasket] = useState(false);
const {AddtoCart, Remove_from_cart, Total_quantity, basket, AddToWhishList, triggerToast, showToast, setShowToast, toastMessage} = useContext(GlobalContext);

const fetchProduct = async () => {
  setLoading(true);
    setError("");
try {
const res = await axios.get(`${API_URL}/${encodeURIComponent(productname)}`);
if (!res.data) {
  setError("Productdata was not found");
  return;
}
setProduct(res.data);
}

catch (error) {
console.error("Failed to fetch productdata from server", error);
setError("Failed to fetch productdata from server");
}
finally {
  setLoading(false);
}
}

useEffect(() => {
fetchProduct();
}, [productname]);

useEffect(() => {
const exists = basket.some((item) => item.name === product?.name); //returns true (and stops) if the item is in the array
if (exists) {
setIsInBasket(true);
} else {setIsInBasket(false);}
}, [basket, product]); // when component renders first time execute this code

  return (
   <div
  className="detailpage text-white"
  style={{ paddingTop: "140px" }}>    

    <Row className='d-flex justify-content-center mx-0 g-0 g-md-2'>      

      {/* <Col xs={12} className="px-0 px-md-2"> */}
      <main className='detailCard d-flex flex-row h-100 flex-wrap justify-content-around align-items-center p-5'>    

        <ToastContainer
  position="center-center"
  className="p-3 position-fixed"
  style={{ zIndex: 1080}}
>
  <Toast
    onClose={() => setShowToast(false)}
    show={showToast}
    delay={2500}
    autohide
    className="custom-cart-toast"
  >
    <Toast.Body className="d-flex align-items-center justify-content-between gap-3">
      <span>✓ {toastMessage}</span>
    </Toast.Body>
  </Toast>
</ToastContainer>
      
      <Col md={6}>
      <img src={product?.imageUrl} className="productPicture img-fluid rounded-3"></img>
      </Col>

      <Col md={6}>
      <section className="d-flex flex-column justify-content-evenly p-2 g-2">

        <div className="infoBoxx mb-2 rounded-3 d-flex align-items-center justify-content-between gap-3">
        <div>
          <span className="infoBadge">COREBYTE PROMO</span>
          <p className="infoTitle mb-1">0% APR &amp; Fast Next-Day Dispatch</p>
          <p className="infoSub mb-0">
            Save up to 120 SEK when you trade in an eligible device at checkout.
          </p>
        </div>
        <button type="button" className="btn btn-sm btn-outline-info infoBtn">
          Details
        </button>
      </div>
        
        <h4>{product?.name}</h4>
        <strong>{product?.price} SEK</strong>
        {product?.description && (product?.description || "").split("|").map((attribute, index) => (
          <p key={index}>- {attribute}</p>
        ))} 

        <div className="cb-meta-bar d-flex align-items-center justify-content-between flex-wrap gap-3 my-3">
  <button type="button" className="cb-meta-details d-flex flex-column align-items-center gap-1">
    <BsCardChecklist size={20} aria-hidden="true" />
    <span>Details</span>
  </button>

          <div className="cb-rating-box d-flex flex-column align-items-end gap-1">
            <div className="cb-stars d-flex align-items-center gap-1" aria-label="5 out of 5 stars">
              <BsStarFill size={16} aria-hidden="true" />
              <BsStarFill size={16} aria-hidden="true" />
              <BsStarFill size={16} aria-hidden="true" />
              <BsStarFill size={16} aria-hidden="true" />
              <BsStarFill size={16} aria-hidden="true" />
            </div>

            <div className="cb-review-count d-flex align-items-center gap-2">
              <span>based on 112 reviews</span>
              <button
                type="button"
                className="cb-info-btn"
                aria-label="Rating information"
                title="Verified Corebyte customer ratings"
              >
                <BsInfoCircleFill size={14} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="mb-3">{product?.inStock > 5 ? (<button className="btnInstore btn btn-info rounded-2"><BsCheck2Circle size={16} /> In store: {product.inStock}</button>) : (<button className="btn btn-danger rounded-2 my-2"><BsLightningChargeFill size={16} /> Less than 4 in store</button>)}</div>       
     <button
  type="button"
  className="btn btn-primary w-100"
  disabled={!product|| product?.inStock <= 0}
  onClick={() =>
    AddtoCart({      
      name: product?.name,
      description: product?.description,
      price: product?.price,
      imageUrl: product?.imageUrl,
    })
  }
>
  <BsCart3 className="cb-cart-icon" size={18} aria-hidden="true" />
  Add to cart
</button>

{isInBasket && (<button className="btn btn-danger w-100 mt-2" onClick={() => Remove_from_cart({
  name: product?.name,
  description: product?.description,
  price: product?.price,
  imageUrl: product?.imageUrl
})}>
  <BsTrash className="cb-cart-icon" size={18} aria-hidden="true" />
  Remove from cart
</button>)}


        <div className="moreOptions d-flex justify-content-around mt-2 flex-wrap">
          <span className="p-2 favoriteAddit" onClick={() => AddToWhishList(product)}><BsHeart size={18} aria-hidden="true" /> <span className="moreOptionslabel"> Wishlist</span></span>
          <span className="p-2"><BsBell size={18} aria-hidden="true" /><span className="moreOptionslabel"> Notify me</span></span>
          <span className="p-2"><BsArrowLeftRight size={18} aria-hidden="true" /><span className="moreOptionslabel"> Compare</span></span>
          <span className="p-2"><BsShare size={18} aria-hidden="true" /> <span className="moreOptionslabel"> Share</span></span>
        </div>
      </section>
      </Col>

      </main>        
      {/* </Col>      */}

    </Row>

    
 
  </div>
  );
};

export default Detailpage;