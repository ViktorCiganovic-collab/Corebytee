import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Menu from './components/menu';
import Slider from './components/slider';
import Main from './components/main';
import ProductCatalogue from './components/productCatalogue';
import Deals from './components/deals';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Globalprovider } from './services/Globalprovider';
import Detailpage from './components/detailpage';
import Customerservice from './components/customerservice';
import FindStore from './components/findstore';
import Cart from './components/cart'
import PaymentSuccess from './components/paymentSuccess';
import Legal from './components/legal'
import TermsAndConditions from './components/termsandconditions';
import ShippingAndReturns from './components/ShippingAndReturns';
import Contact from './components/contact';
import Whishlist from './components/whishlist';
import Footer from './components/footer'

function App() {  

  return (
     <Globalprovider>
    <Router>
    <div className="cb-container d-flex flex-column min-vh-100 w-100 justify-content-center flex-column">      
        <Menu /> 
        <Routes>
          <Route path="/" element={<Main />} />
          <Route path="/catalogue" element={<ProductCatalogue />} />
          <Route path="/detailpage/:productname" element={<Detailpage />} />
          <Route path="/customerservice" element={<Customerservice />} />
          <Route path="/find-store" element={<FindStore />} />
          <Route path="/checkout" element={<Cart />} />
          <Route path="/payment-success" element={<PaymentSuccess />} />
          <Route path="/legal-info" element={<Legal />} />
          <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
          <Route path="/shipping-and-returns" element={<ShippingAndReturns />} />
          <Route path="/contact-section" element={<Contact />} />
          <Route path="/deals" element={<Deals />} />
          <Route path="/whishlist" element={<Whishlist />} />
        </Routes>   
                    
      
      </div>
      <Footer />     
    </Router>
    
    </Globalprovider> 
    
  )
}

export default App
