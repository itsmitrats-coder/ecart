import React from "react";
import ProductCard from "../components/ProductCard";

export default function Electronics({ addToCart }) {
  return (
    <div style={{ display: "flex", justifyContent: "center", gap: "30px", marginTop: "50px" }}>
      <ProductCard name="Smartphone" price="14999" addToCart={addToCart} />
      <ProductCard name="Laptop" price="45999" addToCart={addToCart} />
    </div>
  );
}
