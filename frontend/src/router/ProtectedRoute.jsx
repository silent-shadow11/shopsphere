import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";

const ProtectRoute = () => {
  const isLoggedIn = useSelector((state) => state.auth.login);

  return isLoggedIn ?
      <Outlet />
    : <Navigate
        to={"/login"}
        replace
      />;
};

const ProtectRouteAdmin = () => {
  const isAdmin = useSelector((state) => state.auth.isAdmin);
  return isAdmin ?
      <Outlet />
    : <Navigate
        to={"*"}
        replace
      />;
};

export { ProtectRoute, ProtectRouteAdmin };