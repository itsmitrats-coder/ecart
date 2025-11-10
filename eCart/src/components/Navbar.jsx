import React from "react";
import { Link } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import "./Navbar.css";

export default function Navbar({ cartCount }) {
  return (
    <nav className="navbar">
      <h2 className="logo">eCart</h2>
      <div className="links">
        <Link to="/">Home</Link>
        <Link to="/electronics">Electronics</Link>
        <Link to="/fashion">Fashion</Link>
        <Link to="/cart">
          <FaShoppingCart /> ({cartCount})
        </Link>
      </div>
    </nav>
  );
}
