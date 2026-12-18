// Set in .env (see .env.example). vite.config.js stops the dev server and the
// build when it is missing, and the build also requires https://.
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

import axios from "axios";

// Every request goes through this client: it adds the base URL and the
// Bearer token, so pages and slices only pass the path, like "/customers".
export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

// Requests where a 401 means wrong credentials, not an expired session.
const AUTH_PATHS = ["/login", "/register"];

let onUnauthorized = null;

// main.jsx sets this to log out, so the route guard sends the user to /login.
// Kept as a setter to avoid importing the store here (the slices import this file).
export const setUnauthorizedHandler = (handler) => {
  onUnauthorized = handler;
};

export const attachToken = (config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers = config.headers ?? {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
};

export const handleResponseError = (error) => {
  const status = error.response?.status;
  const url = error.config?.url ?? "";
  if (status === 401 && !AUTH_PATHS.some((path) => url.startsWith(path)) && onUnauthorized) {
    onUnauthorized();
  }
  return Promise.reject(error);
};

apiClient.interceptors.request.use(attachToken, (error) => Promise.reject(error));
apiClient.interceptors.response.use((response) => response, handleResponseError);
