import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import axios from "axios";
import {Link, useParams} from 'react-router-dom';
import React, { useState, useEffect, useContext } from "react";
import '../css/productCatalogue.css';
import banner from '../media/banner.jpeg';
import { GlobalContext } from '../services/Globalprovider';

const ProductCatalogue = () => {

const [categories, setCategories] = useState([]);
const { category: contextCategory, setCategory: setContextCategory } = useContext(GlobalContext);
const [chosenCategory, setChosenCategory] = useState(contextCategory);
const [loading, setLoading] = useState(false);
const API_URL = "https://corebyte-tmf2.onrender.com/products";
const skipNextSyncRef = React.useRef(false);
const [minPrice, setMinPrice] = useState(400);
const [maxPrice, setMaxPrice] = useState(26000);

const fetchProducts = async () => {
  try {
    setLoading(true);
    const res = await axios.get(API_URL);
    setCategories(res.data);
    if (!contextCategory) {
        const initialProduct = res.data.find((item) => item.name === "Gaming Desktops");
    setChosenCategory(initialProduct);
    }    
  } catch (error) {
    console.error("Error fetching courses:", error);
  }
  finally {
    setLoading(false);
  }
};

useEffect(() => {
fetchProducts();
}, []);

useEffect(() => {

    if (skipNextSyncRef.current) {
    skipNextSyncRef.current = false;
    return;
  }

  if (!contextCategory || categories.length === 0) return;

  const targetName = (contextCategory.name || contextCategory || "")
    .toString()
    .trim()
    .toLowerCase();

  const match = categories.find(
    (category) => (category.name || "").trim().toLowerCase() === targetName
  );

  setChosenCategory(match || contextCategory);
}, [contextCategory, categories]);

const SeeBrand = (brend) => {

if (!chosenCategory) return;

  const filteredProducts = chosenCategory.products.filter(
    (product) => product.brand === brend
  );
const updatedCategory = {
    ...chosenCategory,
    products: filteredProducts,
  };
skipNextSyncRef.current = true;
setChosenCategory(updatedCategory);
setContextCategory(updatedCategory);
}

useEffect(() => {
  if (!chosenCategory || categories.length === 0) return;

  const baseCategory = categories.find(
    (category) => category._id === chosenCategory._id || category.name === chosenCategory.name
  );

  if (!baseCategory || !Array.isArray(baseCategory.products)) return;

  const filteredProducts = baseCategory.products.filter(
    (product) => product.price >= minPrice && product.price <= maxPrice
  );

  const updatedCategory = {
    ...baseCategory,
    products: filteredProducts,
  };

  skipNextSyncRef.current = true;
  setChosenCategory(updatedCategory);
  setContextCategory(updatedCategory);
}, [minPrice, maxPrice, categories]);

 const handleMinChange = (e) => {
    const value = Math.min(Number(e.target.value), maxPrice - 1);
    setMinPrice(value);
  };

  const handleMaxChange = (e) => {
    const value = Math.max(Number(e.target.value), minPrice + 1);
    setMaxPrice(value);
  };

  return (
    <div className='catalogue'>
        <Row className='d-flex justify-content-center g-2'>

        <Col lg={3} md={4} xs={5}>
        <aside className="side_menu">
  {categories.map((category) => (
    <div key={category._id || category.name}>
      <p
                    onClick={() => {
            setChosenCategory(category);
            setContextCategory(category);
            }}
        className={category === chosenCategory ? "headlightedCategory" : ""}
        style={{ cursor: "pointer" }}
      >
        {category.name}
      </p>

      {category === chosenCategory && (
  <div>
    {[...new Set(category.products?.map((p) => p.brand).filter(Boolean))].map(
      (brand) => (
        <React.Fragment key={brand} className="brand">
          <span className='brandIdentifier' onClick={() => {SeeBrand(brand)}}>{brand}</span>
          <br />
        </React.Fragment>
      )
    )}
  </div>
)}
    </div>
  ))}

<div className="priceIntervalcontroller w-100 d-flex flex-column align-items-stretch gap-2 px-2">
  <p className="mb-1 small text-center">{minPrice} – {maxPrice} £</p>

  <div className="w-100">
    <label className="priceLabels d-flex flex-column w-100 m-0">
      <span>Min price</span>
      <input
        type="range"
        min="400"
        max="26000"
        value={minPrice}
        onChange={handleMinChange}
        className="w-100 m-0"
      />
    </label>
  </div>

  <div className="w-100">
    <label className="priceLabels d-flex flex-column w-100 m-0">
      <span>Max price:</span>
      <input
        type="range"
        min="400"
        max="26000"
        value={maxPrice}
        onChange={handleMaxChange}
        className="w-100 m-0"
      />
    </label>
  </div>
</div>
</aside> 

        </Col>
        
        <Col lg={7} md={7} xs={7}>
                <section>
                {chosenCategory?.products?.map((product, index) => (

                    
                    <div key={product._id || index} className='productCard d-flex flex-row w-100 flex-wrap align-items-center'>
                    {product.imageUrl && (
                      
                        <img src={product.imageUrl} alt={product.name} className='productPicture img-fluid h-100' />
                        
                    )}
                    <div className='infoArea d-flex flex-column'>
                    <h5>{product.name}</h5>
                    <strong><p>{product.price} SEK</p> </strong>
                    <div>
                      {product.description && (product.description || "").split("|").map((attribute, index) => (
                        <p key={index} className='attributesProducts'> - {attribute.trim()} </p>
                      ))}
                    </div>
                     <Link to={`/detailpage/${encodeURIComponent(product.name)}`}><span className='bg-primary p-1 text-white rounded-2'>Read More</span></Link>
                    </div>

                   

                    </div>
                
                ))}
                </section>
        </Col>
        
        <Col lg={2}>
        <aside className='banner_area'>
        <img src={banner} className='banner img-fluid' />
        </aside>
        </Col>

        </Row>
        


    </div>
  )
}

export default ProductCatalogue