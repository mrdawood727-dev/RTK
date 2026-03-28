import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  item: localStorage.getItem("cart")
    ? JSON.parse(localStorage.getItem("cart"))
    : [],
};
const Addtocart = createSlice({
  name: "cart",
  initialState,
  reducers: {
    additem: (state, action) => {
      // state.value += 1;
      // console.log(action.payload);
      state.item.push(action.payload);
      localStorage.setItem("cart", JSON.stringify(state.item));
    },
    removeitem: (state, action) => {
      const cartData = state.item.filter(
        (item) => item.id !== action.payload.id,
      );
      state.item = cartData;
      localStorage.setItem("cart", JSON.stringify(state.item));
    },
    clearallitem: (state) => {
      state.item = [];
      localStorage.removeItem("cart")
    },
   
  },
});
export const { additem, removeitem, clearallitem } = Addtocart.actions;
export default Addtocart.reducer;
