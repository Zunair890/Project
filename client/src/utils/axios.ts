import { API_URL } from '@env';
import axios from 'axios';
import type { InternalAxiosRequestConfig } from 'axios';
import { useAuthStore } from '../store/useAuthStore';

const normalizedBaseURL = (API_URL || '').replace(/\/+$/, '');

export const axiosInstance = axios.create({
  baseURL: normalizedBaseURL,
  withCredentials: false,
  headers: {
    'Content-Type': 'application/json',
  },
});

axiosInstance.interceptors.request.use(async (config: InternalAxiosRequestConfig) => {
  const token = useAuthStore.getState().token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
