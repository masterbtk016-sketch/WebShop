import React from "react";

function CartModal({ cart, toggleCart,  removeFromCart }) {
  const total = cart.reduce((sum, product) => sum + product.price, 0);

  return (
    <div className="cart-modal">
      <div className="cart-modal-content">
        <button className="close-btn" onClick={toggleCart}>X</button>
        <h2>Giỏ Hàng</h2>
        <ul>
          {cart.map((product, index) => (
            <li key={index} className="cart-item">
              <img src={product.imgSrc} alt={product.name} className="product-image"></img>
              <br></br>
              <p>{product.name} - {product.price.toLocaleString()} VNĐ </p>  
              <button onClick={() => removeFromCart(product.id)} className="delete">Xóa</button>  
            </li>
          ))}
          <br></br>
        </ul>
        <p>Tổng Số Tiền Cần Trả: {total.toLocaleString()} VNĐ</p>
        <br></br>
        <button className="tt-btn" onClick={() => alert("Thanh toán thành công, Cám ơn bạn đã tin dùng MTShop")}>Thanh toán</button>
      </div>
    </div>
  );
}

export default CartModal;
