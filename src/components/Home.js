import React from "react";
import TrangchuList from "./TrangchuList";

function Home({ addToCart }) {
  return (
    <div className="home">
      <TrangchuList addToCart={addToCart}/>
    </div>
  );
}

export default Home;

