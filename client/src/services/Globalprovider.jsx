
import React, { createContext, useContext, useEffect, useState } from 'react';

const GlobalContext = createContext();
const WISHLIST_KEY = "wishlist";

const Globalprovider = ({ children }) => {

const [category, setCategory] = useState(() => {
    try {
      const savedCategory = localStorage.getItem("category");
      return savedCategory ? JSON.parse(savedCategory) : null;
    } catch {
      return null;
    }
  });

const [basket, setBasket] = useState(() => {
const savedBasket = localStorage.getItem('basket');
return savedBasket ? JSON.parse(savedBasket) : [];
}); //set initial value of basket from localstorage

const [wishlist, setWishlist] = useState(() => {
    const savedWishlist = localStorage.getItem('wishlist');
    return savedWishlist ? JSON.parse(savedWishlist) : [];
  });
const [showToast, setShowToast] = useState(false);
const [toastMessage, setToastMessage] = useState("");

const triggerToast = (message) => {
    setToastMessage(message);
    setShowToast(true);
  };

const AddtoCart = (Addedproduct) => {

    var productExists = basket.find((item) => item.name === Addedproduct.name);
    if (!productExists) {
        setBasket([...basket, {...Addedproduct, quantity: 1}]);
        triggerToast(`${Addedproduct.name} was added to shopping cart`);
    } else {
        setBasket(basket.map(item => item.name === Addedproduct.name ? {...item, quantity: item.quantity + 1} : item));
        triggerToast(`1x ${Addedproduct.name} added to cart`);
      }       
    
  }

const Remove_from_cart = (removed_item) => {
  var itemToRemove = basket.find((item) => item.name === removed_item.name);

  if (!itemToRemove) return;

  if (itemToRemove.quantity === 1) {
    // Remove the item completely from basket
    setBasket(basket.filter(item => item.name !== removed_item.name));
    triggerToast(`${removed_item.name} removed from shopping cart`);
  } else {
    // Decrease quantity by 1
    setBasket(basket.map(item =>
      item.name === removed_item.name
        ? { ...item, quantity: item.quantity - 1 }
        : item
    ));
    triggerToast(
    `Removed 1x ${removed_item.name} from cart`
  );
  }  
}

const ClearCart = () => {

  setBasket([]);
}

const Total_quantity = () => {
    return basket.reduce((total, item) => total + item.quantity, 0)
}

const Total_favorites = () => {
  return wishlist.length;
};

const AddToWhishList = (item) => {
  for (let i = 0; i < wishlist.length; i++) {
    if (wishlist[i].name === item.name) {
      return;
    }
  }

  const updated = [];
  for (let i = 0; i < wishlist.length; i++) {
    updated.push(wishlist[i]);
  }
  updated.push(item);

  setWishlist(updated);
  localStorage.setItem(WISHLIST_KEY, JSON.stringify(updated));
  triggerToast(`${item.name} added to favorites`)
};

const RemoveFromFavorites = (item) => {

const filteredFavoriteList = wishlist.filter((favorite, index) => favorite.name !== item.name)
setWishlist(filteredFavoriteList);
localStorage.setItem(WISHLIST_KEY, JSON.stringify(filteredFavoriteList))
};

useEffect(() => {
localStorage.setItem('basket', JSON.stringify(basket));
console.log(basket);  
}, [basket]);

useEffect(() => {
console.log(wishlist);
}, [wishlist]);

useEffect(() => {
    try {
      localStorage.setItem("category", JSON.stringify(category));
      console.log("Chosen category:", category);
    } catch (err) {
      console.error("Failed to save category:", err);
    }
  }, [category]); //each time category component renders run this code

return (
<GlobalContext.Provider value={{category, setCategory, basket, setBasket, wishlist, AddtoCart, Remove_from_cart, ClearCart, Total_quantity, AddToWhishList, RemoveFromFavorites, Total_favorites, triggerToast, showToast, setShowToast, toastMessage}}>
{children}
</GlobalContext.Provider>
)
}

export { Globalprovider ,GlobalContext }