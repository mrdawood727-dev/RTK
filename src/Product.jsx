import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { additem, removeitem } from "./redux/slice";
import { fetchproducts } from "./redux/productslice"

function Product() {
  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(fetchproducts())
  }, [])
  const productselector = useSelector((state) => state.product.items)
  // console.log(productselector)

  const cartselector = useSelector((state) => state.cart.item)
  return (
    <div className="grid">
      {
        productselector.length && productselector.map((item) => (
          <div key={item.id} className="card">
            <img src={item.thumbnail} alt={item.title} />

            <div className="content">
              <div className="title">{item.title}</div>
              <div className="brand">{item.brand}</div>
              <div className="price">{item.price}</div>
              <div className="rating">{item.rating}</div>
            </div>
            <div className="buttons">
              {
                cartselector.find((cartitem => cartitem.id === item.id)) ?
                  <button className="remove-btn" onClick={() => dispatch(removeitem(item))}>
                    Remove from cart
                  </button>
                  :
                  <button className="add-btn" onClick={() => dispatch(additem(item))}>
                    Add to Cart
                  </button>
              }

            </div>
          </div>

        ))
      }
    </div>
  );
}

export default Product;

