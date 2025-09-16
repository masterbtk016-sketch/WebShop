import React from "react";
import ProductItem from "./ProductItem";
import { useParams } from 'react-router-dom';

const products = [
  { 
    id: 1, 
    name: "Đồ Ngủ loại 1",
    price: 300000, 
    imgSrc: require('./image/dongu1.jpg') 
  },
  { 
    id: 2, 
    name: "Đồ Ngủ loại 2", 
    price: 450000, 
    imgSrc: require('./image/dongu2.jpg') 
  },
  { 
    id: 3, 
    name: "Đồ Ngủ loại 3", 
    price: 800000, 
    imgSrc: require('./image/dongu3.jpg')  
  },
  { 
    id: 4, 
    name: "Đồ Ngủ loại 4", 
    price: 150000, 
    imgSrc: require('./image/dongu4.jpg') 
  },
  { 
    id: 5, 
    name: "Đồ Ngủ loại 5", 
    price: 150000, 
    imgSrc: require('./image/dongu5.jpg') 
  },
  { 
    id: 6, 
    name: "Đồ Ngủ loại 6", 
    price: 150000, 
    imgSrc: require('./image/dongu6.jpg') 
  },
  { 
    id: 7, 
    name: "Đồ Ngủ loại 7", 
    price: 150000, 
    imgSrc: require('./image/dongu7.jpg') 
  },
  { 
    id: 8, 
    name: "Đồ Ngủ loại 8", 
    price: 150000,
    imgSrc: require('./image/dongu8.jpg') 
  },
  { 
    id: 9,
    name: "Đồ Ngủ loại 9", 
    price: 150000, 
    imgSrc: require('./image/dongu9.jpg') 
  },
  { 
    id: 10, 
    name: "Đồ Ngủ loại 10", 
    price: 150000, 
    imgSrc: require('./image/dongu10.jpg') 
  },
  { 
    id: 11, 
    name: "Đồ Ngủ loại 11", 
    price: 150000, 
    imgSrc: require('./image/dongu11.jpg') 
  },
  { 
    id: 12, 
    name: "Đồ Ngủ loại 12", 
    price: 150000, 
    imgSrc: require('./image/dongu12.jpg') 
  },
  
];

function DonguList({ addToCart }) {
  const { id } = useParams();
  const product = products.find(p => p.id === parseInt(id));

  return (
    <div>
      <br></br>
      <div>
      <center><h1 style={{ color: 'red' }}>CÁC SẢN PHẨM ĐỒ NGỦ NỔI BẬT </h1></center>
      </div>
    <div className="product-list">
        
      {products.map((product) => (
        <ProductItem key={product.id} product={product} addToCart={addToCart} />
      ))}
      </div>

    </div>
  );
}

export default DonguList;

