import React from "react";
import ProductItem from "./ProductItem";
import { useParams } from 'react-router-dom';

const products = [
  { 
    id: 1, 
    name: "Trang Sức loại 1",
    price: 300000, 
    imgSrc: require('./image/ts1.jpg') 
  },
  { 
    id: 2, 
    name: "Trang Sức loại 2", 
    price: 450000, 
    imgSrc: require('./image/ts2.jpg') 
  },
  { 
    id: 3, 
    name: "Trang Sức loại 3", 
    price: 800000, 
    imgSrc: require('./image/ts3.jpg')  
  },
  { 
    id: 4, 
    name: "Trang Sức loại 4", 
    price: 150000, 
    imgSrc: require('./image/ts4.jpg') 
  },
  { 
    id: 5, 
    name: "Trang Sức loại 5", 
    price: 150000, 
    imgSrc: require('./image/ts5.jpg') 
  },
  { 
    id: 6, 
    name: "Trang Sức loại 6", 
    price: 150000, 
    imgSrc: require('./image/ts6.jpg') 
  },
  { 
    id: 7, 
    name: "Trang Sức loại 7", 
    price: 150000, 
    imgSrc: require('./image/ts7.jpg') 
  },
  { 
    id: 8, 
    name: "Trang Sức loại 8", 
    price: 150000,
    imgSrc: require('./image/ts8.jpg') 
  },
  { 
    id: 9,
    name: "Trang Sức loại 9", 
    price: 150000, 
    imgSrc: require('./image/ts9.jpg') 
  },
  { 
    id: 10, 
    name: "Trang Sức loại 10", 
    price: 150000, 
    imgSrc: require('./image/ts10.jpg') 
  },
  { 
    id: 11, 
    name: "Trang Sức loại 11", 
    price: 150000, 
    imgSrc: require('./image/ts11.jpg') 
  },
  { 
    id: 12, 
    name: "Trang Sức loại 12", 
    price: 150000, 
    imgSrc: require('./image/ts12.jpg') 
  },
  
];

function TrangSucList({ addToCart }) {
  const { id } = useParams();
  const product = products.find(p => p.id === parseInt(id));

  return (
    <div>
      <br></br>
      <div>
      <center><h1 style={{ color: 'red' }}>CÁC SẢN PHẨM TRANG SỨC NỔI BẬT </h1></center>
      </div>
    <div className="product-list">
        
      {products.map((product) => (
        <ProductItem key={product.id} product={product} addToCart={addToCart} />
      ))}
      </div>

    </div>
  );
}

export default TrangSucList;

