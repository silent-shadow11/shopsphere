import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  authLoading: true,
  productLoading: true,
  categoryLoading: true,
  cartLoading: false,
  orderLoading: false,
};

const loadingSilce = createSlice({
  name: "Loading",
  initialState,
  reducers: {
    setAuthLoading: (state, action) => {
      state.authLoading = action.payload;
    },
    setProductLoading: (state, action) => {
      state.productLoading = action.payload;
    },
    setCategoryLoading: (state, action) => {
      state.categoryLoading = action.payload;
    },
    setCartLoading: (state, action) => {
      state.cartLoading = action.payload;
    },
    setOrderLoading: (state, action) => {
      state.orderLoading = action.payload;
    },
  },
});

export const {
  setAuthLoading,
  setCartLoading,
  setCategoryLoading,
  setOrderLoading,
  setProductLoading,
} = loadingSilce.actions;

export default loadingSilce.reducer;
