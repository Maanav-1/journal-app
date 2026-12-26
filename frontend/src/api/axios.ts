import axios from 'axios';
import { useAuthStore } from '../store/useAuthStore';

const api = axios.create({
  baseURL: 'https://journalapp-springboot-8who.onrender.com',
});

api.interceptors.request.use((config) => {
  // Pull the token from the Zustand store's state
  const token = useAuthStore.getState().token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle 401s globally to force a logout and redirect to the auth page
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      useAuthStore.getState().logout(); //
      window.location.href = '/auth'; // Redirect to auth page instead of root
    }
    return Promise.reject(error);
  }
);

export default api;