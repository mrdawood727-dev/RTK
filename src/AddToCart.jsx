import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

function AddToCart() {
  const cartselector = useSelector((state) => state.cart.item)
  // console.log(cartselector.length)
  return (
    <div className="cart">
      <Link to="/cart">
        🛒
        <sup className="cart-count">{cartselector.length ? cartselector.length : 0}</sup>
      </Link>
    </div>
  );
}

export default AddToCart;