import { Navigate, Outlet } from "react-router-dom";

import { useAuth } from "@/context/hooks/use-auth";

export const RequireGuest = () => {
  const { authenticated } = useAuth();

  if (authenticated) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default RequireGuest;