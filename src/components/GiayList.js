import React from "react";
import ProductItem from "./ProductItem";
import { useParams } from 'react-router-dom';

const products = [
  { 
    id: 1, 
    name: "Giày loại 1",
    price: 300000, 
    imgSrc: require('./image/giay1.jpg') 
  },
  { 
    id: 2, 
    name: "Giày loại 2", 
    price: 450000, 
    imgSrc: require('./image/giay2.jpg') 
  },
  { 
    id: 3, 
    name: "Giày loại 3", 
    price: 800000, 
    imgSrc: require('./image/giay3.jpg')  
  },
  { 
    id: 4, 
    name: "Giày loại 4", 
    price: 150000, 
    imgSrc: require('./image/giay4.jpg') 
  },
  { 
    id: 5, 
    name: "Giày loại 5", 
    price: 150000, 
    imgSrc: require('./image/giay5.jpg') 
  },
  { 
    id: 6, 
    name: "Giày loại 6", 
    price: 150000, 
    imgSrc: require('./image/giay6.jpg') 
  },
  { 
    id: 7, 
    name: "Giày loại 7", 
    price: 150000, 
    imgSrc: require('./image/giay7.jpg') 
  },
  { 
    id: 8, 
    name: "Giày loại 8", 
    price: 150000,
    imgSrc: require('./image/giay8.jpg') 
  },
  { 
    id: 9,
    name: "Giày loại 9", 
    price: 150000, 
    imgSrc: require('./image/giay9.jpg') 
  },
  { 
    id: 10, 
    name: "Giày loại 10", 
    price: 150000, 
    imgSrc: require('./image/giay10.jpg') 
  },
  { 
    id: 11, 
    name: "Giày loại 11", 
    price: 150000, 
    imgSrc: require('./image/giay11.jpg') 
  },
  { 
    id: 12, 
    name: "Giày loại 12", 
    price: 150000, 
    imgSrc: require('./image/giay12.jpg') 
  },
  
];

function GiayList({ addToCart }) {
  const { id } = useParams();
  const product = products.find(p => p.id === parseInt(id));

  return (
    <div>
      <br></br>
      <div>
      <center><h1 style={{ color: 'red' }}>CÁC SẢN PHẨM GIÀY NỔI BẬT </h1></center>
      </div>
    <div className="product-list">
        
      {products.map((product) => (
        <ProductItem key={product.id} product={product} addToCart={addToCart} />
      ))}
      </div>

    </div>
  );
}

export default GiayList;

