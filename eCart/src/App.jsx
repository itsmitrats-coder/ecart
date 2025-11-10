import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Electronics from "./pages/Electronics";
import Fashion from "./pages/Fashion";
import Cart from "./components/Cart";

export default function App() {
  const [cart, setCart] = useState([]);
  const addToCart = (product) => {
    const existing = cart.find((item) => item.name === product.name);
    if (existing) {
      setCart(
        cart.map((item) =>
          item.name === product.name
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };
  const increaseQty = (name) => {
    setCart(
      cart.map((item) =>
        item.name === name ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };
  const decreaseQty = (name) => {
    setCart(
      cart
        .map((item) =>
          item.name === name
            ? { ...item, quantity: Math.max(1, item.quantity - 1) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

 
  const removeFromCart = (name) => {
    setCart(cart.filter((item) => item.name !== name));
  };

  return (
    <Router>
      <Navbar cartCount={cart.reduce((sum, i) => sum + i.quantity, 0)} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/electronics" element={<Electronics addToCart={addToCart} />} />
        <Route path="/fashion" element={<Fashion addToCart={addToCart} />} />
        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              increaseQty={increaseQty}
              decreaseQty={decreaseQty}
              removeFromCart={removeFromCart}
            />
          }
        />
      </Routes>
    </Router>
  );
}
