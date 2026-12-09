import React, { useContext, useState } from "react";
import axios from "axios";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { loadStripe } from "@stripe/stripe-js";
import "../css/cart.css";
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);
import { GlobalContext } from "../services/Globalprovider";

const Cart = () => {
  const { AddtoCart, Remove_from_cart, Total_quantity, basket } =
    useContext(GlobalContext);

  const [customer, setCustomer] = useState({
    firstName: "",
    lastName: "",
    email: "",
    address: "",
  });
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const items = Array.isArray(basket) ? basket : [];
  const totalCount =
    typeof Total_quantity === "number"
      ? Total_quantity
      : items.reduce((acc, item) => acc + (item.quantity || 1), 0);

  const totalPrice = items.reduce(
    (sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 1),
    0
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCustomer((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckout = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (items.length === 0) {
      setErrorMsg("Your cart is empty.");
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post('https://corebyte-tmf2.onrender.com/payment-request', {
        firstName: customer.firstName,
        lastName: customer.lastName,
        email: customer.email,
        address: customer.address,
        cart: items,
      });

      if (res.data?.url) {
        window.location.href = res.data.url;
      } else if (res.data?.sessionId) {
        const stripe = await stripePromise;
        await stripe?.redirectToCheckout({ sessionId: res.data.sessionId });
      }
    } catch (err) {
      console.error("Checkout error:", err);
      setErrorMsg(
        err.response?.data?.error || "Failed to start payment session."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="cart-page container" id="cartSite">


      {items.length === 0 ? (
        <div className="text-center text-white">
              <h2 className="text-white">Shopping Cart ({totalCount})</h2>
        <h1 className="text-center">
          Your cart is currently empty.
        </h1>
        </div>
      ) : (
        <Row className="g-4 mt-2">
          <Col lg={7}>
            <div className="cart-items">
              {items.map((item) => {
                const itemId = item._id || item.id || item.name;
                const qty = item.quantity || 1;
                return (
                  <div key={itemId} className="cart-item-card">
                    {item.image && (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="cart-item-img"
                      />
                    )}
                    <div className="cart-item-info">
                      <h5>{item.name}</h5>
                      <p className="cart-item-price">
                        {Number(item.price).toFixed(2)} SEK
                      </p>
                    </div>
                    <div className="cart-item-actions">
                      <button
                        type="button"
                        onClick={() => Remove_from_cart && Remove_from_cart(item)}
                      >
                        -
                      </button>
                      <span>{qty}</span>
                      <button
                        type="button"
                        onClick={() => AddtoCart && AddtoCart(item)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </Col>

          <Col lg={5}>
            <form className="checkout-box" onSubmit={handleCheckout}>
              <h4>Checkout Details</h4>

              <div className="mb-2">
                <label>First Name</label>
                <input
                  type="text"
                  name="firstName"
                  value={customer.firstName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-2">
                <label>Last Name</label>
                <input
                  type="text"
                  name="lastName"
                  value={customer.lastName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-2">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  value={customer.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label>Address</label>
                <input
                  type="text"
                  name="address"
                  value={customer.address}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="cart-summary">
                <span>Total:</span>
                <strong>{totalPrice.toFixed(2)} SEK</strong>
              </div>

              {errorMsg && <p className="cart-error">{errorMsg}</p>}

              <button
                type="submit"
                className="checkout-btn"
                disabled={loading}
              >
                {loading ? "Redirecting to Stripe..." : "Proceed to Payment"}
              </button>
              {errorMsg && (<p style={{ 'color': "red"}}></p>)}
            </form>
          </Col>
        </Row>
      )}
    </div>
  );
};

export default Cart;