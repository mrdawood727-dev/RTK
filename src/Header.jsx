import React from "react";
import AddToCart from "./AddToCart";
import { Link } from "react-router-dom";

function Header() {
  return (
    <nav className="navbar">
      <h2 className="logo">MyShop</h2>

      <ul className="nav-links">
        <li><Link to={"/"}>Home</Link></li>
      </ul>
      <AddToCart />
    </nav>
  );
}

export default Header;