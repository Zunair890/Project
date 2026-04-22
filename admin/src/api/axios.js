import axios from 'axios';

const ADMIN_API_BASE =
  import.meta.env.VITE_API_URL || 'http://192.168.0.108:5000/api/auth/admin';

const API = axios.create({
  baseURL: ADMIN_API_BASE.replace(/\/$/, ''),
});

// Attach token to every request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('adminToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auto-logout on 401
API.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('adminToken');
      localStorage.removeItem('adminUser');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default API;
