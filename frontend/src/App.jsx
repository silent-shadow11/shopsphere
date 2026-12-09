import { useEffect } from "react";
import api from "./lib/axios.js";
import { useDispatch } from "react-redux";
import {
  setAdmin,
  setCart,
  setLoading,
  setLogin,
  setOrder,
  setProfile,
} from "./redux/slice/AuthSilce.js";
import { setCategories } from "./redux/slice/CategorySilce.js";
import { setProduct } from "./redux/slice/ProductSilce.js";

function App() {
  const dispatch = useDispatch();
  useEffect(() => {
    const fetchCurrentUser = async () => {
      try {
        let response;

        try {
          response = await api.get("/users/getCurrentUser");
        } catch (error) {
          if (error.response?.status === 401) {
            // Verify refresh token
            await api.get("/users/verifyUser");

            // Retry current user request
            response = await api.get("/users/getCurrentUser");
          } else {
            throw error;
          }
        }

        dispatch(setProfile(response?.data?.data));
        dispatch(
          setAdmin(response?.data?.data?.role?.toLowerCase() === "admin"),
        );
        dispatch(setLogin(true));
      } catch (error) {
        dispatch(setAdmin(false));
        dispatch(setProfile(null));
        dispatch(setLogin(false));
        console.error(error);
      }
    };

    const fetchCategory = async () => {
      try {
        const response = await api.get("/users/getallCategory");
        dispatch(setCategories(response?.data?.data || []));
      } catch (error) {
        dispatch(setCategories([]));
        console.error(error);
      }
    };
    const fetchAllproduct = async () => {
      try {
        const response = await api.get("/users/getallproduct");
        dispatch(setProduct(response?.data?.data));
      } catch (error) {
        dispatch(setProduct([]));
        console.error(error);
      }
    };
    const fetchCart = async () => {
      try {
        const response = await api.get("/cart/getcart");
        // console.log(response?.data?.data);

        dispatch(setCart(response?.data?.data || []));
        // console.log(response);
      } catch (error) {
        console.error(error);
      }
    };
    const fetchOrder = async () => {
      try {
        const response = await api.get("/users/getmyorder");
        // console.log(response?.data?.data);

        dispatch(setOrder(response?.data?.data || []));
        // console.log(response);
      } catch (error) {
        console.error(error);
      }
    };
    fetchCart();
    fetchAllproduct();
    fetchCategory();
    fetchCurrentUser();
    fetchOrder();
  }, []);
  return <>{/* <Profile/> */}</>;
}

export default App;
