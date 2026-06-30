import { createContext, useEffect, useState } from "react";
import type { ReactNode } from "react";

import { api } from "@/lib/axios";
import type { AuthenticatedUser, AuthenticationResponse } from "@/commons/types";

interface AuthContextType {
  authenticated: boolean;
  authenticatedUser?: AuthenticatedUser;
  handleLogin: (
    authenticationResponse: AuthenticationResponse | string,
    username?: string
  ) => void;
  handleLogout: () => void;
}

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthContext = createContext({} as AuthContextType);

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [authenticated, setAuthenticated] = useState(false);
  const [authenticatedUser, setAuthenticatedUser] =
    useState<AuthenticatedUser>();

  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");

    if (storedToken) {
      const token = JSON.parse(storedToken);

      api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      setAuthenticated(true);

      if (storedUser) {
        setAuthenticatedUser(JSON.parse(storedUser));
      }
    }
  }, []);

  const handleLogin = (
    authenticationResponse: AuthenticationResponse | string,
    username?: string
  ) => {
    const token =
      typeof authenticationResponse === "string"
        ? authenticationResponse
        : authenticationResponse.token;

    localStorage.setItem("token", JSON.stringify(token));

    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;

    const user =
      typeof authenticationResponse !== "string" && authenticationResponse.user
        ? authenticationResponse.user
        : {
            username: username ?? "Usuário",
          };

    localStorage.setItem("user", JSON.stringify(user));

    setAuthenticatedUser(user);
    setAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    delete api.defaults.headers.common["Authorization"];

    setAuthenticated(false);
    setAuthenticatedUser(undefined);
  };

  return (
    <AuthContext.Provider
      value={{
        authenticated,
        authenticatedUser,
        handleLogin,
        handleLogout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};