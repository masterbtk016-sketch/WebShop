import React, { useState } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Header from "./components/Header";

import Headline from "./components/Headline";
import Footer from "./components/Footer";
import Home from "./components/Home";
import CartModal from "./components/CartModal";
import UserLogin from "./components/UserLogin";
import Register from "./components/Register";
import CategoryMenu from "./components/CategoryMenu";
import GiayList from "./components/GiayList";
import AoList from "./components/AoList";
import QuanList from "./components/QuanList";
import DepList from "./components/DepList";
import DonguList from "./components/DonguList";
import TrangSucList from "./components/TrangSucList";
import PhuKienList from "./components/PhuKienList";
import './Css/style.css';
import './Css/Header.css';
import './Css/Footer.css';
import './Css/Menu.css';
import './Css/Productlist.css';
import './Css/Productitem.css';
import './Css/CartModal.css';
import './Css/UserLogin.css';
import './Css/Headline.css';
import './Css/Register.css';


function App () {
  const products =[
    
  ];

  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [user, setUser] = useState(null); 
  const [searchQuery, setSearchQuery] = useState('');

  const addToCart = (product) => {
    setCart([...cart, product]);
  };
  
  const removeFromCart = (productId) => {
    setCart(cart.filter(product => product.id !== productId));
  };

  const toggleCart = () => {
    setIsCartOpen(!isCartOpen);
  };

  const handleLogin = (User) => {
    setUser(User);
  };

  const handleLogout = () => {
    setUser(null);
  };
  return (
    <Router>
      <div className="App">
        <Header cart={cart} toggleCart={toggleCart} user={user} handleLogout={handleLogout} searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
        
        <Headline/> 
        <CategoryMenu/>
        
        <Routes>
          <Route path="/" element={<Home addToCart={addToCart} />} />
          <Route path="/trangchu" element={<Home addToCart={addToCart} />} />
          <Route path="/Ao" element={<AoList addToCart={addToCart} />}/>
          <Route path="/Quan" element={<QuanList addToCart={addToCart}/>}/>
          <Route path="/Giay" element={<GiayList addToCart={addToCart} />}/>
          <Route path="/Dep" element={<DepList addToCart={addToCart} />}/>
          <Route path="/Ngu" element={<DonguList addToCart={addToCart} />}/>
          <Route path="/Trangsuc" element={<TrangSucList addToCart={addToCart} />}/>
          <Route path="/PhuKien" element={<PhuKienList addToCart={addToCart} />}/>
          <Route path="/login" element={<UserLogin handleLogin={handleLogin} />} />
          <Route path="/register" element={<Register handleLogin={handleLogin} />} />
        </Routes>  
        <Footer />
        {isCartOpen && <CartModal cart={cart} toggleCart={toggleCart} removeFromCart={removeFromCart}/>}
      </div>
    </Router>
  );
};
export default App;
