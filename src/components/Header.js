import React  from "react";
import { Link } from "react-router-dom";
import 'font-awesome/css/font-awesome.min.css';
import logo from '../components/image/logoshop.png';

function Header({ cart, toggleCart, user, handleLogout , searchQuery, setSearchQuery }) {
  return (
    <header className="header">
      <div className="logo-container">
        <img src={logo} alt="Logo" className="logo"/>
              <h1>MTShop</h1> 
      </div>
      <div>
      </div>
      <div className="header-right">
        {user ? (
          <div>
            <span>Chào, {user.name}</span>
            <button onClick={handleLogout}>Đăng xuất</button>
          </div>
        ) : (
          <Link to="/Login">
            <button>Đăng nhập</button>
          </Link>
        )}
           <Link to="/Register">
            <button>Đăng ký</button>
          </Link>
        <button onClick={toggleCart}>Giỏ hàng ({cart.length})</button>
      </div>
    </header>
  );
}

export default Header;
