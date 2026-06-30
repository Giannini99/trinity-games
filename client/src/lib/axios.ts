import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:8080",
});

const extractToken = (value: string | null): string | null => {
  if (!value) {
    return null;
  }

  const cleanValue = value.replaceAll('"', "").trim();

  if (cleanValue.startsWith("eyJ")) {
    return cleanValue;
  }

  try {
    const parsed = JSON.parse(value);

    if (typeof parsed === "string" && parsed.startsWith("eyJ")) {
      return parsed;
    }

    if (parsed?.token) {
      return parsed.token;
    }

    if (parsed?.accessToken) {
      return parsed.accessToken;
    }

    if (parsed?.jwt) {
      return parsed.jwt;
    }
  } catch {
    return null;
  }

  return null;
};

const getToken = (): string | null => {
  const possibleKeys = [
    "token",
    "trinity_token",
    "auth_token",
    "jwt",
    "accessToken",
    "access_token",
    "auth",
    "authenticatedUser",
  ];

  for (const key of possibleKeys) {
    const token = extractToken(localStorage.getItem(key));

    if (token) {
      return token;
    }
  }

  for (let index = 0; index < localStorage.length; index++) {
    const key = localStorage.key(index);

    if (!key) {
      continue;
    }

    const token = extractToken(localStorage.getItem(key));

    if (token) {
      return token;
    }
  }

  return null;
};

api.interceptors.request.use((config) => {
  const token = getToken();

  if (token) {
    config.headers = config.headers ?? {};
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("trinity_token");
      localStorage.removeItem("auth_token");
      localStorage.removeItem("jwt");
      localStorage.removeItem("accessToken");
      localStorage.removeItem("access_token");
      localStorage.removeItem("auth");
      localStorage.removeItem("authenticatedUser");
      localStorage.removeItem("user");
      localStorage.removeItem("trinity_user");

      if (
        window.location.pathname !== "/login" &&
        window.location.pathname !== "/register"
      ) {
        window.location.href = "/login";
      }
    }

    return Promise.reject(error);
  }
);