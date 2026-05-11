import { create } from 'zustand';
import { api } from '../services/api';

export const useAuthStore = create((set) => ({
  user: null,
  token: localStorage.getItem('token') || null,
  isLoading: false,
  error: null,

  login: async (email, password) => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.post('/auth/login', { email, password });
      const { access_token } = response.data;
      localStorage.setItem('token', access_token);
      set({ token: access_token });
      
      // Optionally fetch user profile right after login
      const userRes = await api.get('/auth/me');
      set({ user: userRes.data, isLoading: false });
      return true;
    } catch (err) {
      set({ 
        isLoading: false, 
        error: err.response?.data?.detail || 'Failed to login' 
      });
      return false;
    }
  },

  register: async (email, password) => {
    set({ isLoading: true, error: null });
    try {
      await api.post('/auth/register', { email, password });
      // After registration, log the user in immediately
      const response = await api.post('/auth/login', { email, password });
      const { access_token } = response.data;
      localStorage.setItem('token', access_token);
      set({ token: access_token });

      const userRes = await api.get('/auth/me');
      set({ user: userRes.data, isLoading: false });
      return true;
    } catch (err) {
      set({ 
        isLoading: false, 
        error: err.response?.data?.detail || 'Failed to register' 
      });
      return false;
    }
  },

  logout: () => {
    localStorage.removeItem('token');
    set({ user: null, token: null });
  },

  fetchUser: async () => {
    const token = localStorage.getItem('token');
    if (!token) return;
    
    set({ isLoading: true, error: null });
    try {
      const response = await api.get('/auth/me');
      set({ user: response.data, isLoading: false });
    } catch (err) {
      set({ 
        user: null, 
        token: null, 
        isLoading: false,
        error: 'Session expired' 
      });
    }
  }
}));
