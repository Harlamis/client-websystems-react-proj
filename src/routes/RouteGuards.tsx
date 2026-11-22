import { Navigate, Outlet, useLocation } from "react-router";
import { useAuthContext } from "../hooks/useAuthContext";

export const RequireAuth = () => {
  const { isAuthenticated } = useAuthContext();
  const location = useLocation();

  return isAuthenticated ? (
    <Outlet />
  ) : (
    <Navigate to="/login" replace state={{ from: location }} />
  );
};

export const RedirectAuthenticated = () => {
  const { isAuthenticated } = useAuthContext();

  return isAuthenticated ? <Navigate to="/" replace /> : <Outlet />;
};
