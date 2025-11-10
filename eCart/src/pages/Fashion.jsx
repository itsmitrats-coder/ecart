import React from "react";
import ProductCard from "../components/ProductCard";

export default function Fashion({ addToCart }) {
  return (
    <div style={{ display: "flex", justifyContent: "center", gap: "30px", marginTop: "50px" }}>
      <ProductCard name="T-Shirt" price="799" addToCart={addToCart} />
      <ProductCard name="Sneakers" price="2999" addToCart={addToCart} />
    </div>
  );
}
