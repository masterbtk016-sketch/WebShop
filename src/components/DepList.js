import React from "react";
import ProductItem from "./ProductItem";
import { useParams } from 'react-router-dom';

const products = [
  { 
    id: 1, 
    name: "Dép loại 1",
    price: 300000, 
    imgSrc: require('./image/dep1.jpg') 
  },
  { 
    id: 2, 
    name: "Dép loại 2", 
    price: 450000, 
    imgSrc: require('./image/dep2.jpg') 
  },
  { 
    id: 3, 
    name: "Dép loại 3", 
    price: 800000, 
    imgSrc: require('./image/dep3.jpg')  
  },
  { 
    id: 4, 
    name: "Dép loại 4", 
    price: 150000, 
    imgSrc: require('./image/dep4.jpg') 
  },
  { 
    id: 5, 
    name: "Dép loại 5", 
    price: 150000, 
    imgSrc: require('./image/dep5.jpg') 
  },
  { 
    id: 6, 
    name: "Dép loại 6", 
    price: 150000, 
    imgSrc: require('./image/dep6.jpg') 
  },
  { 
    id: 7, 
    name: "Dép loại 7", 
    price: 150000, 
    imgSrc: require('./image/dep7.jpg') 
  },
  { 
    id: 8, 
    name: "Dép loại 8", 
    price: 150000,
    imgSrc: require('./image/dep8.jpg') 
  },
  { 
    id: 9,
    name: "Dép loại 9", 
    price: 150000, 
    imgSrc: require('./image/dep9.jpg') 
  },
  { 
    id: 10, 
    name: "Dép loại 10", 
    price: 150000, 
    imgSrc: require('./image/dep10.jpg') 
  },
  { 
    id: 11, 
    name: "Dép loại 11", 
    price: 150000, 
    imgSrc: require('./image/dep11.jpg') 
  },
  { 
    id: 12, 
    name: "Dép loại 12", 
    price: 150000, 
    imgSrc: require('./image/dep12.jpg') 
  },
  
];

function DepList({ addToCart }) {
  const { id } = useParams();
  const product = products.find(p => p.id === parseInt(id));

  return (
    <div>
      <br></br>
      <div>
      <center><h1 style={{ color: 'red' }}>CÁC SẢN PHẨM DÉP NỔI BẬT </h1></center>
      </div>
    <div className="product-list">
        
      {products.map((product) => (
        <ProductItem key={product.id} product={product} addToCart={addToCart} />
      ))}
      </div>

    </div>
  );
}

export default DepList;

