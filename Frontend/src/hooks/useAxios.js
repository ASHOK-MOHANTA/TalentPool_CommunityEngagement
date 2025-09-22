// src/hooks/useAxios.js
import axios from "axios";

const BASE_URL = "http://localhost:5000/api";

export default function useAxios() {
  const instance = axios.create({
    baseURL: BASE_URL,
    headers: { "Content-Type": "application/json" },
  });

  instance.interceptors.request.use(
    (config) => {
      const token = localStorage.getItem("token");
      if (token) config.headers.Authorization = `Bearer ${token}`;
      return config;
    },
    (err) => Promise.reject(err)
  );

  // Do not auto-logout here
  instance.interceptors.response.use(
    (res) => res,
    (err) => Promise.reject(err)
  );

  return instance;
}
