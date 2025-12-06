
import axios from "axios";

const api = axios.create({
  baseURL: "/api", // automatically maps to /api routes in Next.js
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true, // for cookies
});

export default api;
