import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";
import Spinner from "../components/loaders/spinner";

const ProtectRoute = () => {
  const {
    authLoading,
    productLoading,
    categoryLoading,
    cartLoading,
    orderLoading,
  } = useSelector((state) => state.loading);

  const { profile, login } = useSelector((state) => state.auth);

  if (authLoading) {
    return <Spinner />;
  }

  if (!login || !profile) {
    return (
      <Navigate
        to="/login"
        replace
      />
    );
  }

  return <Outlet />;
};

const ProtectRouteAdmin = () => {
  const { authLoading } = useSelector((state) => state.loading);
  const { profile, login } = useSelector((state) => state.auth);

  if (authLoading) return <Spinner />;

  if (!login || !profile) {
    return (
      <Navigate
        to="/login"
        replace
      />
    );
  }

  const isAdmin = profile?.role?.toLowerCase() === "admin";
  if (!isAdmin) {
    return <Navigate to={"/"} />;
  }
  return <Outlet />;
};

export { ProtectRoute, ProtectRouteAdmin };
