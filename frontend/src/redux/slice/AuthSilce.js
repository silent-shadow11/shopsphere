import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  profile: null,
  cart: [],
  login: false,
  order: [],
  loading: false,
};

const authSilce = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setProfile: (state, action) => {
      state.profile = action.payload;
    },
    setLogin: (state, action) => {
      state.login = action.payload;
    },
    setCart: (state, action) => {
      state.cart = action.payload;
    },
    setOrder: (state, action) => {
      state.order = action.payload;
    },
    addOrder: (state, action) => {
      state.order.unshift(action.payload);
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
  },
});

export const { setProfile, setLogin, setCart, setOrder, setLoading,addOrder } =
  authSilce.actions;

export default authSilce.reducer;
