import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { clearallitem, removeitem } from './redux/slice';
import { useNavigate } from 'react-router-dom';

function CartList() {
  const cartselector = useSelector((state) => state.cart.item);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [cartItem, setcartItem] = useState(cartselector)
  const manageQuantity = (id, q) => {
    const quantity = parseInt(q) > 1 ? parseInt(q) : 1
    const cartTempItem = cartselector.map((item) => {
      return item.id == id ? { ...item, quantity } : item
    })
    setcartItem(cartTempItem)

  }

    const handleCheckout = () => {
      alert("Your order has been placed successfully🚀")

      dispatch(clearallitem());

      navigate("/")
    }

    return (
      <div className="cart-container">
        <h2 className="cart-title">Your Shopping Basket ({cartItem.length})</h2>

        <div className="cart-items-wrapper">
          {cartItem.length > 0 ? (
            cartItem.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="cart-img-box">
                  <img src={item.thumbnail} alt={item.title} />
                </div>

                <div className="cart-details">
                  <h3>{item.title}</h3>
                  <p className="cart-brand">{item.brand}</p>
                  <p className="cart-price">${item.quantity ? item.price * item.quantity : item.price}</p>
                </div>

                <div className="cart-actions">
                  <input onChange={(e => manageQuantity(item.id, e.target.value))} value={item.quantity ? item.quantity : 1} type="number" placeholder='enter quantity' />
                  <button
                    className="remove-cart-btn"
                    onClick={() => dispatch(removeitem(item))}
                  >
                    Remove Item
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="empty-cart">
              <p>Your cart is empty! 🛒</p>
              <button className="shop-now-btn" onClick={() => window.location.href = "/"}>
                Shop Now
              </button>
            </div>
          )}
        </div>

        {cartItem.length > 0 && (
          <div className="cart-summary">
            <h3>Total Items: {cartItem.length}</h3>
            <h3>Total Amount: ${cartItem.reduce((sum, item) => item.quantity ? sum + Number(item.price * item.quantity) : sum + item.price, 0).toFixed(2)}</h3>
            <button className="checkout-btn" onClick={handleCheckout}>Proceed to Checkout</button>
          </div>
        )}
      </div>
    );
  }


export default CartList;