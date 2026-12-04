import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  adminproduct: [],
  loading: false,
  adminorder: [],
  singleorder:[]
};

const AdminSilce = createSlice({
  name: "admin",
  initialState,
  reducers: {
    setAdminProduct: (state, action) => {
      state.adminproduct = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setAdminOrder: (state, action) => {
      state.adminorder = action.payload;
    },
    setAdminSingleOrder:(state,action)=>{
      state.singleorder=action.payload
    }
  },
});

export const { setAdminProduct, setLoading, setAdminOrder,setAdminSingleOrder } =
  AdminSilce.actions;

export default AdminSilce.reducer;
