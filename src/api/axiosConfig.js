import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  "https://employee-portal-backend-a862.onrender.com";

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Attach JWT token automatically to every request if logged in
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("adminToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Auto-logout if token expires or backend returns 401/403
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && (error.response.status === 401 || error.response.status === 403)) {
      localStorage.removeItem("adminToken");
      localStorage.removeItem("adminUser");
      window.dispatchEvent(new Event("authChange"));
    }
    return Promise.reject(error);
  }
);

export default api;