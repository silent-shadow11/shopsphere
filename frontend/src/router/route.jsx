import { createBrowserRouter, Route, Router } from "react-router-dom";
import Layout from "../Layout";
import Home from "../components/Home/user/Home";
import Login from "../components/auth/Login/Login";
import Signin from "../components/auth/Signin/Signin.jsx";
import Signout from "../components/auth/Signout/signout.jsx";
import Profile from "../components/Home/user/Profile.jsx";
import Shop from "../components/features/shop.jsx";
import AdminHome from "../components/Home/admin/AdminHome.jsx";
import ViewAllOrder from "../components/Home/admin/viewAllOrder.jsx";
import Order from "../components/Home/user/Order.jsx";
import Adress from "../components/Home/user/Adress.jsx";
import Cart from "../components/Home/user/Cart.jsx";
import AddProduct from "../components/Home/admin/addProduct.jsx";
import ProductDetails from "../components/features/productDetails.jsx";
import Categories from "../components/features/categories.jsx";
import CheckoutOrder from "../components/features/placedOrder.jsx";
import ProfileEdit from "../components/features/ProfileEdit.jsx";
import AdminAllProduct from "../components/Home/admin/AllProduct.jsx";
import OTPVerify from "../components/auth/OTPVerify/OTPVerify.jsx";
import AdminProductDetails from "../components/Home/admin/ProductDetails.jsx";
import AdminOrderDetails from "../components/Home/admin/orderDetails.jsx";
import OrderDetails from "../components/features/orderDetails.jsx";
import NotFound from "../components/features/notFound.jsx";
import { ProtectRoute, ProtectRouteAdmin } from "./ProtectedRoute.jsx";

import ResetPasswordOTPVerify from "../components/auth/forgetPassword/Otpverify.jsx";
import ResetPassword from "../components/auth/forgetPassword/resetPassword.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/signin",
        element: <Signin />,
      },
      {
        path: "/signout",
        element: <Signout />,
      },
      {
        path: "/verify",
        element: <OTPVerify />,
      },
      {
        path: "/reset-password-otpverify",
        element: <ResetPasswordOTPVerify />,
      },
      {
        path: "/resetPassword",
        element: <ResetPassword />,
      },
      //ProtectRoute
      {
        element: <ProtectRoute />,
        children: [
          {
            path: "/profile",
            element: <Profile />,
          },
          {
            path: "/myorder",
            element: <Order />,
          },
          {
            path: "/savedAdress",
            element: <Adress />,
          },
          {
            path: "/bag",
            element: <Cart />,
          },
          {
            path: "/checkoutOrder",
            element: <CheckoutOrder />,
          },
          {
            path: "/editProfile",
            element: <ProfileEdit />,
          },
          {
            path: "/orderDetails/:orderId",
            element: <OrderDetails />,
          },
        ],
      },
      //ProtectrouterAdmin
      {
        element: <ProtectRouteAdmin />,
        children: [
          {
            path: "/admin",
            element: <AdminHome />,
          },
          {
            path: "/admin/orders",
            element: <ViewAllOrder />,
          },
          {
            path: "/addToProduct",
            element: <AddProduct />,
          },
          {
            path: "/admin/AllProduct",
            element: <AdminAllProduct />,
          },
          {
            path: "/admin/ProductDetails",
            element: <AdminProductDetails />,
          },
          {
            path: "/admin/orderDetails/:orderId",
            element: <AdminOrderDetails />,
          },
        ],
      },
      {
        path: "/shop/:id",
        element: <Shop />,
      },
      {
        path: "/productDetails/:id",
        element: <ProductDetails />,
      },
      {
        path: "/categories",
        element: <Categories />,
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
]);

export default router;
