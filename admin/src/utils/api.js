// utils/api.js
import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_API, // ya jo bhi tumhara base url hai
  withCredentials: true,
});

// Sirf JSON requests ke liye Content-Type set karo — FormData ko chhoo mat karo
API.interceptors.request.use((config) => {
  if (config.data instanceof FormData) {
    delete config.headers["Content-Type"]; // browser/axios boundary khud add karega
  } else {
    config.headers["Content-Type"] = "application/json";
  }
  return config;
});

export default API;