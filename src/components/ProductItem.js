import React from "react";

function ProductItem({ product, addToCart}) {
  return (
    <div className="product-item">
      <img className="image" src={product.imgSrc} alt={product.name} />
      <h3>{product.name}</h3>
      <p>Giá: {product.price.toLocaleString()} VNĐ</p>
      <button onClick={() => addToCart(product)}>Thêm vào giỏ</button>
    </div>
  );
}

export default ProductItem;
