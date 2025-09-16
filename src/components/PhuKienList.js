import React from "react";
import ProductItem from "./ProductItem";
import { useParams } from 'react-router-dom';

const products = [
   { 
    id: 1, 
    name: "Đồng Hồ loại 1",
    price: 300000, 
    imgSrc: require('./image/dh1.jpg') 
  },
  { 
    id: 2, 
    name: "Đồng Hồ loại 2", 
    price: 450000, 
    imgSrc: require('./image/dh2.jpg') 
  },
  { 
    id: 3, 
    name: "Đồng Hồ loại 3", 
    price: 800000, 
    imgSrc: require('./image/dh3.jpg')  
  },
  { 
    id: 4, 
    name: "Đồng Hồ loại 4", 
    price: 150000, 
    imgSrc: require('./image/dh4.jpg') 
  },
  { 
    id: 5, 
    name: "Đồng Hồ loại 5", 
    price: 150000, 
    imgSrc: require('./image/dh5.jpg') 
  },
  { 
    id: 6, 
    name: "Đồng Hồ loại 6", 
    price: 150000, 
    imgSrc: require('./image/dh6.jpg') 
  },
  { 
    id: 7, 
    name: "Đồng Hồ loại 7", 
    price: 150000, 
    imgSrc: require('./image/dh7.jpg') 
  },
  { 
    id: 8, 
    name: "Đồng Hồ loại 8", 
    price: 150000,
    imgSrc: require('./image/dh8.jpg') 
  },
  { 
    id: 9,
    name: "Đồng Hồ loại 9", 
    price: 150000, 
    imgSrc: require('./image/dh9.jpg') 
  },
  { 
    id: 10, 
    name: "Đồng Hồ loại 10", 
    price: 150000, 
    imgSrc: require('./image/dh10.jpg') 
  },
  { 
    id: 11, 
    name: "Đồng Hồ loại 11", 
    price: 150000, 
    imgSrc: require('./image/dh11.jpg') 
  },
  { 
    id: 12, 
    name: "Đồng Hồ loại 12", 
    price: 150000, 
    imgSrc: require('./image/dh12.jpg') 
  },
  { 
    id: 13, 
    name: "Mũ lữ trai loại 1", 
    price: 150000, 
    imgSrc: require('./image/mu1.jpg') 
  },
  { 
    id: 14, 
    name: "Mũ lữ trai loại 2", 
    price: 150000, 
    imgSrc: require('./image/mu2.jpg') 
  },
  { 
    id: 15, 
    name: "Mũ lữ trai loại 3", 
    price: 150000, 
    imgSrc: require('./image/mu3.jpg') 
  },
  { 
    id: 16, 
    name: "Mũ lữ trai loại 4", 
    price: 150000, 
    imgSrc: require('./image/mu4.jpg') 
  },
  { 
    id: 17, 
    name: "Mũ lữ trai loại 5", 
    price: 150000, 
    imgSrc: require('./image/mu5.jpg') 
  },
  { 
    id: 18, 
    name: "Mũ lữ trai loại 6", 
    price: 150000, 
    imgSrc: require('./image/mu6.jpg') 
  },
  { 
    id: 19, 
    name: "Mũ lữ trai loại 7", 
    price: 150000, 
    imgSrc: require('./image/mu7.jpg') 
  },
  { 
    id: 20, 
    name: "Mũ lữ trai loại 8", 
    price: 150000, 
    imgSrc: require('./image/mu8.jpg') 
  },
  { 
    id: 21, 
    name: "Mũ lữ trai loại 9", 
    price: 150000, 
    imgSrc: require('./image/mu9.jpg') 
  },
  { 
    id: 22, 
    name: "Mũ lữ trai loại 10", 
    price: 150000, 
    imgSrc: require('./image/mu10.jpg') 
  },
  { 
    id: 23, 
    name: "Mũ lữ trai loại 11", 
    price: 150000, 
    imgSrc: require('./image/mu11.jpg') 
  },
  { 
    id: 24, 
    name: "Mũ lữ trai loại 12", 
    price: 150000, 
    imgSrc: require('./image/mu12.jpg') 
  },
  
];

function PhuKienList({ addToCart }) {
  const { id } = useParams();
  const product = products.find(p => p.id === parseInt(id));

  return (
    <div>
      <br></br>
      <div>
      <center><h1 style={{ color: 'red' }}>CÁC SẢN PHẨM PHỤ KIỆN NỔI BẬT </h1></center>
      </div>
    <div className="product-list">
        
      {products.map((product) => (
        <ProductItem key={product.id} product={product} addToCart={addToCart} />
      ))}
      </div>

    </div>
  );
}

export default PhuKienList;

