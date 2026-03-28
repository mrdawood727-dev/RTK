import React from "react";

import Product from "./Product";
import "./App.css";
import Header from "./header";
import CartList from "./cartList";
import { BrowserRouter, Route, Routes } from "react-router-dom";

function App() {
  return (
    <>
      <BrowserRouter>
        <Header />

        <Routes>
          <Route path="/" element={<div className="products">
            <Product />
          </div>}></Route>

          <Route path="/cart" element={<CartList />}></Route>
        </Routes>
      </BrowserRouter>


    </>
  );
}

export default App;