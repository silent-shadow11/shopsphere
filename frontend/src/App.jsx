import { useEffect } from "react";
import api from "./lib/axios.js";
import { useDispatch, useSelector } from "react-redux";
import {
  setAdmin,
  setCart,
  setLogin,
  setOrder,
  setProfile,
} from "./redux/slice/AuthSilce.js";
import { setCategories } from "./redux/slice/CategorySilce.js";
import { setProduct } from "./redux/slice/ProductSilce.js";
import {
  setAuthLoading,
  setCartLoading,
  setCategoryLoading,
  setOrderLoading,
  setProductLoading,
} from "./redux/slice/LoadingSilce.js";
import AuthLoader from "./components/loaders/AuthLoadder.jsx";

function App() {
  const dispatch = useDispatch();
  const authloadding = useSelector((state) => state.loading.authLoading);
  useEffect(() => {
    const fetchCategory = async () => {
      dispatch(setCategoryLoading(true));
      try {
        const response = await api.get("/users/getallCategory");
        dispatch(setCategories(response?.data?.data || []));
      } catch (error) {
        dispatch(setCategories([]));
        console.error(error);
      } finally {
        dispatch(setCategoryLoading(false));
      }
    };
    const fetchAllproduct = async () => {
      dispatch(setProductLoading(true));
      try {
        const response = await api.get("/users/getallproduct");
        // console.log(response?.data?.data?.product);

        dispatch(setProduct(response?.data?.data?.product));
      } catch (error) {
        dispatch(setProduct([]));
        console.error(error);
      } finally {
        dispatch(setProductLoading(false));
      }
    };

    const fetchCart = async () => {
      dispatch(setCartLoading(true));
      try {
        const response = await api.get("/cart/getcart");
        // console.log(response?.data?.data);

        dispatch(setCart(response?.data?.data || []));
        // console.log(response);
      } catch (error) {
        console.error(error);
      } finally {
        dispatch(setCartLoading(false));
      }
    };
    const fetchOrder = async () => {
      dispatch(setOrderLoading(true));
      try {
        const response = await api.get("/users/getmyorder");
        // console.log(response?.data?.data);

        dispatch(setOrder(response?.data?.data || []));
        // console.log(response);
      } catch (error) {
        console.error(error);
      } finally {
        dispatch(setOrderLoading(false));
      }
    };
    const fetchCurrentUser = async () => {
      dispatch(setAuthLoading(true));
      try {
        let response;

        try {
          response = await api.get("/users/getCurrentUser");
          console.log(response);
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
        await Promise.all([fetchCart(), fetchOrder()]);
      } catch (error) {
        console.log(error);

        dispatch(setAdmin(false));
        dispatch(setProfile(null));
        dispatch(setLogin(false));
        console.error(error);
      } finally {
        dispatch(setAuthLoading(false));
      }
    };
    fetchAllproduct();
    fetchCategory();
    fetchCurrentUser();
  }, []);
  if (authloadding) return <AuthLoader />;
  return <>{/* <Profile/> */}</>;
}

export default App;
