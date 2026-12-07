import React, { useEffect, useState } from "react";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { Link } from "react-router-dom";
import axios from "axios";
import "../css/deals.css";

const Deals = () => {
  const [deals, setDeals] = useState([]);
  const [loading, setLoading] = useState(false);
  const API_URL = "https://corebyte-tmf2.onrender.com/products";

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await axios.get(API_URL);
      const categoriesList = Array.isArray(res.data) ? res.data : [];

      const foundDeals = [];
      categoriesList.forEach((category) => {
        const filtered = (category.products || []).filter(
          (product, index) => typeof product.discount === "string" && product.discount.trim() !== ""
        );
        foundDeals.push(...filtered);
      });

      setDeals(foundDeals);
    } catch (err) {
      console.error("Error fetching deals:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  if (loading) {
    return <div className="deals_page text-center">Loading deals...</div>;
  }

  return (
    <div className="deals_page">
      <Row className="d-flex flex-column flex-md-row g-4">
        {deals.map((product, index) => (
          <Col md={4} key={product._id ?? index}>
            <div className="productInformation">
              <img
                className="pictureItem img-fluid w-100"
                src={product.imageUrl}
                alt={product.name}
              />

              <div className="d-flex align-items-center justify-content-between gap-2 my-3">
                <h6 className="info_about_item dealTitle m-0">{product.name}</h6>
                <span className="dealBadge">{product.discount}</span>
              </div>

              <div className="d-flex align-items-center justify-content-between mt-3">
                <span className="info_about_item dealPrice m-0">
                  <strong>{product.price}</strong> SEK
                </span>

                <Link to={`/detailpage/${encodeURIComponent(product.name)}`}>
                  <span className="bg-primary p-2 text-white rounded-2 d-inline-block">
                    Read More
                  </span>
                </Link>
              </div>
            </div>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default Deals;