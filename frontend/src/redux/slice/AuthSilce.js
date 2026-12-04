import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  profile: null,
  cart: [],
  login: false,
  order: [],
  loading: false,
  singleOrder:[],
  isAdmin:false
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
    setSingleOrder:(state,action)=>{
      state.singleOrder=action.payload
    },
    setAdmin:(state,action)=>{
      state.isAdmin=action.payload
    }
  },
});

export const { setProfile, setLogin, setCart, setOrder, setLoading,addOrder,setSingleOrder,setAdmin } =
  authSilce.actions;

export default authSilce.reducer;
