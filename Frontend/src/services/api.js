// // src/services/api.js
// import axios from 'axios';

// const API_BASE_URL = 'http://localhost:5000/api';

// const api = axios.create({
//   baseURL: API_BASE_URL,
// });

// // Add token to requests
// api.interceptors.request.use((config) => {
//   const token = localStorage.getItem('token');
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });

// // Auth API
// export const authAPI = {
//   login: (credentials) => api.post('/auth/login', credentials),
// };

// // Menu API
// export const menuAPI = {
//   getAll: () => api.get('/menus'),
//   getById: (id) => api.get(`/menus/${id}`),
//   create: (data) => api.post('/menus', data),
//   update: (id, data) => api.put(`/menus/${id}`, data),
//   delete: (id) => api.delete(`/menus/${id}`),
// };

// // Table API
// export const tableAPI = {
//   getAll: () => api.get('/tables'),
//   getById: (id) => api.get(`/tables/${id}`),
//   create: (data) => api.post('/tables', data),
//   update: (id, data) => api.put(`/tables/${id}`, data),
//   delete: (id) => api.delete(`/tables/${id}`),
// };

// // Order API
// export const orderAPI = {
//   getAll: () => api.get('/orders'),
//   getById: (id) => api.get(`/orders/${id}`),
//   create: (data) => api.post('/orders', data),
//   update: (id, data) => api.put(`/orders/${id}`, data),
//   delete: (id) => api.delete(`/orders/${id}`),
// };

// // Report API
// export const reportAPI = {
//   getReport: (period) => api.get(`/reports/${period}`),
// };

// export default api;

// src/services/api.js
import axios from "axios";

const API_BASE_URL = "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Auto logout if 401 response
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (credentials) => api.post("/auth/login", credentials),
};

// Menu API
export const menuAPI = {
  getAll: () => api.get("/menus"),
  getById: (id) => api.get(`/menus/${id}`),
  create: (data) => api.post("/menus", data),
  update: (id, data) => api.put(`/menus/${id}`, data),
  delete: (id) => api.delete(`/menus/${id}`),
};

// Table API
export const tableAPI = {
  getAll: () => api.get("/tables"),
  getById: (id) => api.get(`/tables/${id}`),
  create: (data) => api.post("/tables", data),
  update: (id, data) => api.put(`/tables/${id}`, data),
  delete: (id) => api.delete(`/tables/${id}`),
};

// Order API
export const orderAPI = {
  // getAll: () => api.get("/orders"),
    getAll: (params = '') => api.get(`/orders?${params}`),
  getById: (id) => api.get(`/orders/${id}`),
  create: (data) => api.post("/orders", data),
  update: (id, data) => api.put(`/orders/${id}`, data),
  delete: (id) => api.delete(`/orders/${id}`),
};

// src/services/api.js
export const reportAPI = {
  getReport: (params) => {
    if (typeof params === "string") {
      return api.get(`/reports/${params}`);
    } else {
      return api.get("/reports", { params });
    }
  },
  getAvailableYears: () => api.get("/reports/years"),
  getAvailableMonths: (year) =>
    api.get("/reports/months", { params: { year } }),
  getAvailableWeeks: (year, month) =>
    api.get("/reports/weeks", {
      params: { year, month },
    }),
  getCustomReport: (startDate, endDate) =>
    api.get("/reports/custom", {
      params: { startDate, endDate },
    }),
};

// Dashboard API
export const dashboardAPI = {
  getStats: () => api.get("/dashboard/stats"),
  getTodayStats: () => api.get("/dashboard/today-stats"),
};

export default api;
