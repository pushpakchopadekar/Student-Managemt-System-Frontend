/**
 * Axios instance for SMS API. Base URL points to Spring Boot backend.
 * With Vite proxy, /api is forwarded to http://localhost:8080/api
 */
import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

export default api;
