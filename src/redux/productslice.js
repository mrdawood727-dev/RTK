import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchproducts = createAsyncThunk("products", async () => {
  const response = await fetch("https://dummyjson.com/products");
  const jsonresponse = await response.json();
  return jsonresponse.products;
});

const initialState = {
  items: [],
  status: undefined,
  error: null,
};

const productSlice = createSlice({
  name: "productSlice",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(fetchproducts.fulfilled, (state, action) => {
      state.status = "succeeded", 
      state.items = action.payload
    }); 
  },
});

export default productSlice.reducer;
