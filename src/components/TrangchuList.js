import React from "react";
import ProductItem from "./ProductItem";
import { useParams } from 'react-router-dom';

const productc = [
  { 
    id: 1, 
    name: "Áo giảm giá loại 1",
    price: 100000, 
    imgSrc: require('./image/tc25.jpeg') 
  },
  { 
    id: 2, 
    name: "Áo giảm giá loại 2", 
    price: 200000, 
    imgSrc: require('./image/tc20.jpg') 
  },
  { 
    id: 3, 
    name: "Áo giảm giá loại 3", 
    price: 300000, 
    imgSrc: require('./image/tc21.jpg')  
  },
  { 
    id: 4, 
    name: "Áo giảm giá loại 4", 
    price: 400000, 
    imgSrc: require('./image/tc22.jpg') 
  },
  { 
    id: 5, 
    name: "Áo giảm giá loại 5", 
    price: 500000, 
    imgSrc: require('./image/tc23.jpg') 
  },
  { 
    id: 6, 
    name: "Áo giảm giá loại 6", 
    price: 600000, 
    imgSrc: require('./image/tc24.jpg') 
  },
  { 
    id: 7, 
    name: "Lữ Trai giảm giá 1", 
    price: 700000, 
    imgSrc: require('./image/mu13.jpg') 
  },
  { 
    id: 8, 
    name: "Lữ Trai giảm giá 2", 
    price: 600000,
    imgSrc: require('./image/mu14.jpg') 
  },
  { 
    id: 9,
    name: "Lữ Trai giảm giá 3", 
    price: 500000, 
    imgSrc: require('./image/mu15.jpg') 
  },
  { 
    id: 10, 
    name: "Lữ Trai giảm giá 4", 
    price: 400000, 
    imgSrc: require('./image/mu16.jpg') 
  },
  { 
    id: 11, 
    name: "Lữ Trai giảm giá 5", 
    price: 300000, 
    imgSrc: require('./image/mu17.jpg') 
  },
  { 
    id: 12, 
    name: "Lữ Trai giảm giá 6", 
    price: 100000, 
    imgSrc: require('./image/mu18.png') 
  },
  { 
    id: 13, 
    name: "Đồng Hồ giảm giá loại 1", 
    price: 100000, 
    imgSrc: require('./image/tcdh2.jpg') 
  },
  { 
    id: 14, 
    name: "Đồng Hồ giảm giá loại 2", 
    price: 100000, 
    imgSrc: require('./image/tcdh3.jpg') 
  },
  { 
    id: 15, 
    name: "Đồng Hồ giảm giá loại 3", 
    price: 100000, 
    imgSrc: require('./image/tcdh4.jpg') 
  },
  { 
    id: 16, 
    name: "Đồng Hồ giảm giá loại 4", 
    price: 100000, 
    imgSrc: require('./image/tcdh5.png') 
  },
  { 
    id: 17, 
    name: "Đồng Hồ giảm giá loại 5", 
    price: 100000, 
    imgSrc: require('./image/tcdh1.jpg') 
  },
  { 
    id: 18, 
    name: "Đồng Hồ giảm giá loại 6", 
    price: 100000, 
    imgSrc: require('./image/tcdh6.jpg') 
  },
  { 
    id: 19, 
    name: "Quần Jeans giảm giá loại 1", 
    price: 100000, 
    imgSrc: require('./image/tcquan1.jpg') 
  },
  { 
    id: 20, 
    name: "Quần Jeans giảm giá loại 2", 
    price: 100000, 
    imgSrc: require('./image/tcquan2.jpg') 
  },
  { 
    id: 21, 
    name: "Quần Jeans giảm giá loại 3", 
    price: 100000, 
    imgSrc: require('./image/tcquan3.jpg') 
  },
  { 
    id: 22, 
    name: "Quần Jeans giảm giá loại 4", 
    price: 100000, 
    imgSrc: require('./image/tcquan4.jpg') 
  },
  { 
    id: 23, 
    name: "Quần Jeans giảm giá loại 5", 
    price: 100000, 
    imgSrc: require('./image/tcquan5.JPG') 
  },
  { 
    id: 24, 
    name: "Quần Jeans giảm giá loại 6", 
    price: 100000, 
    imgSrc: require('./image/tcquan6.jpg') 
  },


];

function TrangchuList({ addToCart }) {
  const { id } = useParams();
  const product = productc.find(p => p.id === parseInt(id));

  return (
    <div>
      <br></br>
      <div>
  <center><h1 style={{ color: 'red' }}>CÁC SẢN PHẨM GIẢM GIÁ </h1></center>
</div>
    <div className="product-list">
      {productc.map((product) => ( 
        <ProductItem key={product.id} product={product} addToCart={addToCart} />
      ))}
    </div>
    </div>
  );
}

export default TrangchuList;
