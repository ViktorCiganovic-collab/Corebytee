import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import Slider from './slider';
import Productslider from './productslider';
import GamingDesktopSlider from "./gamingdesktopslider";
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import '../css/main.css';
import { GlobalContext } from "../services/Globalprovider";

const Main = () => {

const [categories, setCategories] = useState([]);
const [gamingProducts, setGamingProducts] = useState([]);
const [loading, setLoading] = useState(false);
const { category, setCategory } = useContext(GlobalContext);

const API_URL = "https://corebyte-tmf2.onrender.com/products";

const fetchGamingPCs = async (slug) => {
try {
setLoading(true);
const response = await axios.get(`${API_URL}/${slug}`);
setGamingProducts(response.data.products || []);
}
catch (error) {
    console.error("Error fetching courses:", error);
  }
  finally {
    setLoading(false);
  }
} 

const fetchProducts = async () => {
  try {
    setLoading(true);
    const res = await axios.get(API_URL);
    setCategories(res.data);
  } catch (error) {
    console.error("Error fetching courses:", error);
  }
  finally {
    setLoading(false);
  }
};

useEffect(() => {
    fetchProducts();
    fetchGamingPCs('gaming-desktops');
    console.log(categories)
}, []);

  return (
    <div>

    <Slider />

    <Productslider slides={categories} />

    {/* <GamingDesktopSlider products={gamingProducts} /> */}
     {/* <figcaption className="text-left ml-3 mt-3"><h1>Gaming router PC</h1></figcaption> */}
    <Row className="showCase qv-row justify-content-center align-items-start g-4 py-3 mb-2">
      <figcaption className="text-left position-relative figcapt"><h1>Gaming router PC</h1></figcaption>
      <Col md={5} className="text-center">
       
        <img
          className="img-fluid rounded-3 qv-img"
          src="https://www.ljudochbild.se/wp-content/uploads/sites/2/Netgear_R8500.jpg"
          alt="ASUS GT-BN98 Pro Quad-Band WiFi 8 Gaming Router"
        />
      </Col>
      <Col md={5} className="qv-info d-flex flex-column justify-content-center align-items-center h-100">
        <p className="fw-semibold lh-sm mb-2 qv-title">
          ASUS GT-BN98 Pro Quad-Band WiFi 8 Gaming Router, 320MHz &amp; 4096-QAM, 10G Ports, Game Acceleration, and Mesh/VPN
        </p>
        <p className="small fw-medium mb-2 qv-promo">
          $50 promotional gift card w/ purchase, limited offer
        </p>
        <ul className="small ps-3 mb-0 qv-list">
          <li>Wireless Data Rates: BN30000 / Up to 30Gbps</li>
          <li>Frequency Band: 2.4GHz 4x4 5GHz 4x4 6GHz-1 4x4 6GHz-2 4x4</li>
          <li>WAN Ports: 1 x 10Gbps, 1 x 2.5Gbps for WAN/LAN</li>
          <li>Interface: 1 x USB 3.2 Gen1, 1 x USB 2.0</li>
          <li>Model #: GT-BN98 PRO</li>
        </ul>
      </Col>
    </Row>


    </div>
  )
}

export default Main