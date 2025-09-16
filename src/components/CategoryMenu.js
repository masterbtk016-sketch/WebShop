import React from "react";
import { Link } from 'react-router-dom';
function CategoryMenu() {
  return (
    <nav className="category-menu">
      <ul>
        <li><Link to="/trangchu">Home</Link></li>
        <li><Link to="/Ao">Áo</Link></li>
        <li><Link to="/Quan">Quần</Link></li>
        <li><Link to="/Giay">Giày</Link></li>
        <li><Link to="/Dep">Dép</Link></li>
        <li><Link to="/Ngu">Đồ Ngủ</Link></li>
        <li><Link to="/Trangsuc">Trang sức</Link></li>
        <li><Link to="/Phukien">Phụ Kiện</Link></li>
      </ul>
    </nav>
  );
}
export default CategoryMenu;

