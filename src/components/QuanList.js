import React from "react";
import ProductItem from "./ProductItem";
import { useParams } from 'react-router-dom';


const products = [
  { 
    id: 1, 
    name: "Quần short loại 1",
    price: 300000, 
    imgSrc: require('./image/quan1.jpg') 
  },
  { 
    id: 2, 
    name: "Quần short loại 2", 
    price: 450000, 
    imgSrc: require('./image/quan2.jpg') 
  },
  { 
    id: 3, 
    name: "Quần short loại 3", 
    price: 800000, 
    imgSrc: require('./image/quan3.jpg') 
  },
  { 
    id: 4, 
    name: "Quần short loại 4", 
    price: 150000, 
    imgSrc: require('./image/quan4.jpg') 
  },
  { 
    id: 5, 
    name: "Quần short loại 5", 
    price: 150000, 
    imgSrc: require('./image/quan5.jpg') 
  },
  { 
    id: 6, 
    name: "Quần short loại 6", 
    price: 150000, 
    imgSrc: require('./image/quan6.jpg') 
  },
  { 
    id: 7, 
    name: "Quần Jean loại 1", 
    price: 150000, 
    imgSrc: require('./image/quan7.jpg') 
  },
  { 
    id: 8, 
    name: "Quần Jean loại 2", 
    price: 150000,
    imgSrc: require('./image/quan8.jpg') 
  },
  { 
    id: 9,
    name: "Quần Jean loại 3", 
    price: 150000, 
    imgSrc: require('./image/quan9.jpg') 
  },
  { 
    id: 10, 
    name: "Quần Jean loại 4", 
    price: 150000, 
    imgSrc: require('./image/quan10.jpg') 
  },
  { 
    id: 11, 
    name: "Quần Jean loại 5", 
    price: 150000, 
    imgSrc: require('./image/quan11.jpg') 
  },
  { 
    id: 12, 
    name: "Quần Jean loại 6", 
    price: 150000, 
    imgSrc: require('./image/quan12.jpg') 
  },
  
];

function QuanList({ addToCart }) {
  const { id } = useParams();
  const product = products.find(p => p.id === parseInt(id));

  return (
    <div>
      <br></br>
      <div>
      <center><h1 style={{ color: 'red' }}>CÁC SẢN PHẨM QUẦN NỔI BẬT </h1></center>
      </div>
    <div className="product-list">
      {products.map((product) => (
        <ProductItem key={product.id} product={product} addToCart={addToCart} />
      ))}
      </div>

    </div>
    
  );
}

export default QuanList;

