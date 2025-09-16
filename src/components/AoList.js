import React from "react";
import ProductItem from "./ProductItem";
import { useParams } from 'react-router-dom';


const products = [
  { 
    id: 1, 
    name: "Áo thun loại 1",
    price: 300000, 
    imgSrc: require('./image/ao1.jpg') 
  },
  { 
    id: 2, 
    name: "Áo thun loại 2", 
    price: 450000, 
    imgSrc: require('./image/ao2.jpg') 
  },
  { 
    id: 3, 
    name: "Áo thun loại 3", 
    price: 800000, 
    imgSrc: require('./image/ao3.jpg') 
  },
  { 
    id: 4, 
    name: "Áo thun loại 4", 
    price: 150000, 
    imgSrc: require('./image/ao4.jpg') 
  },
  { 
    id: 5, 
    name: "Áo thun loại 5", 
    price: 150000, 
    imgSrc: require('./image/ao5.jpg') 
  },
  { 
    id: 6, 
    name: "Áo thun loại 6", 
    price: 150000, 
    imgSrc: require('./image/ao6.jpg') 
  },
  { 
    id: 7, 
    name: "Áo thun loại 7", 
    price: 150000, 
    imgSrc: require('./image/ao7.jpg') 
  },
  { 
    id: 8, 
    name: "Áo thun loại 8", 
    price: 150000,
    imgSrc: require('./image/ao8.jpg') 
  },
  { 
    id: 9,
    name: "Áo thun loại 9", 
    price: 150000, 
    imgSrc: require('./image/ao9.jpg') 
  },
  { 
    id: 10, 
    name: "Áo thun loại 10", 
    price: 150000, 
    imgSrc: require('./image/ao10.jpg') 
  },
  { 
    id: 11, 
    name: "Áo thun loại 11", 
    price: 150000, 
    imgSrc: require('./image/ao11.jpg') 
  },
  { 
    id: 12, 
    name: "Áo thun loại 12", 
    price: 150000, 
    imgSrc: require('./image/ao12.jpg') 
  },
  
];

function AoList({ addToCart }) {
  const { id } = useParams();
  const product = products.find(p => p.id === parseInt(id));

  return (
    <div>
      <br></br>
      <div>
      <center><h1 style={{ color: 'red' }}>CÁC SẢN PHẨM ÁO NỔI BẬT </h1></center>
      </div>
    <div className="product-list">
      {products.map((product) => (
        <ProductItem key={product.id} product={product} addToCart={addToCart} />
      ))}
    </div>
    </div>
  );
}

export default AoList;

