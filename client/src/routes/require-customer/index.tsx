import { Navigate, Outlet } from "react-router-dom";

import { useAuth } from "@/context/hooks/use-auth";

export const RequireCustomer = () => {
  const { authenticatedUser } = useAuth();

  const isAdmin =
    authenticatedUser?.username === "admin" ||
    authenticatedUser?.authorities?.some(
      (auth) => auth.authority === "ROLE_ADMIN"
    );

  if (isAdmin) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};