// Set in .env (see .env.example). vite.config.js stops the dev server and the
// build when it is missing, and the build also requires https://.
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

import axios from "axios";

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);
