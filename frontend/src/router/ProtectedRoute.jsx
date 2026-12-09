import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";
import Spinner from "../components/loaders/spinner";

const ProtectRoute = () => {
  const { profile, login, loading } = useSelector((state) => state.auth);

  if (loading) {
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
  const { profile, loading } = useSelector((state) => state.auth);

  if (loading) return <Spinner />;

  const isAdmin = profile?.role?.toLowerCase() === "admin";
  if (!isAdmin) {
    return <Navigate to={"*"} />;
  }
  return <Outlet />;
};

export { ProtectRoute, ProtectRouteAdmin };
