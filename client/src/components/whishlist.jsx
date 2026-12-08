
import React, { useContext, useEffect, useState } from "react";
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import "../css/whishlist.css";
import { GlobalContext } from "../services/Globalprovider";


const Whishlist = () => {
    const {wishlist, RemoveFromFavorites, Total_favorites} = useContext(GlobalContext);
    
  return (
    <div className="whishlistPage">  
        
        {wishlist.length !== 0 ? (<Row className="d-flex flex-column flex-md-row justify-content-center g-3 p-2">
        <h3 className="text-center">Favorites</h3>
        
        {wishlist.map((favorite, index) => (
            <Col md={4}>
                <div className="boxInformation">
                    <img className="pictureItem w-100 img-fluid" src={favorite.imageUrl} />
            <div className="d-flex align-items-center justify-content-between gap-2 my-3">
                <h6 className="info_about_item dealTitle m-0">{favorite.name}</h6>
                <span className="dealBadge">{favorite.price} SEK</span>
              </div>

            <div className="d-flex align-items-center justify-content-between gap-2 my-3">
                <span className={favorite.brand ? "brandInformation" : ""}>{favorite.brand !== "" ? `Brand: ${favorite.brand}` : " "}</span>
                <span><button className="btn btn-danger" onClick={() => RemoveFromFavorites(favorite)}>Remove</button></span>
                <span>{favorite.inStock ? `Available: ${favorite.inStock}` : ""}</span>
            </div>
            
            </div>
            </Col>
        ))}

        </Row>
) : <h2 className="text-center p-2">Favorite list empty</h2>}
        
    </div>
  )
}

export default Whishlist