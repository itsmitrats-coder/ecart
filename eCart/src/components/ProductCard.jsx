import React from "react";
import "./ProductCard.css";

export default function ProductCard({ name, price, addToCart }) {
  return (
    <div className="product-card">
      <h3>{name}</h3>
      <p>₹{price}</p>
      <button onClick={() => addToCart({ name, price })}>Add to Cart</button>
    </div>
  );
}
