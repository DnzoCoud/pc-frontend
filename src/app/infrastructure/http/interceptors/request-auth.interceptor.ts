import { httpClient } from "../httpClient";

httpClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');

  const requiresAuth =
    !config.url?.startsWith('/auth') ||
    config.url === '/auth/logout';

  if (token && requiresAuth) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});