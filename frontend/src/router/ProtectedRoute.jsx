import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";
import Spinner from "../components/loaders/spinner";

const ProtectRoute = () => {
  const profile = useSelector((state) => state.auth.profile);
  const isLoggedIn = useSelector((state) => state.auth.login);

  if (!profile) return <Spinner />;

  return isLoggedIn ?
      <Outlet />
    : <Navigate
        to={"/login"}
        replace
      />;
};

const ProtectRouteAdmin = () => {
  const profile = useSelector((state) => state.auth.profile);

  if (!profile) return <Spinner />;

  const isAdmin = profile?.role?.toLowerCase() === "admin";

  return isAdmin ?
      <Outlet />
    : <Navigate
        to="*"
        replace
      />;
};

export { ProtectRoute, ProtectRouteAdmin };
