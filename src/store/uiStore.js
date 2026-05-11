import { create } from 'zustand';

export const useUIStore = create((set) => ({
  isLoading: false,
  error: null,
  emergencyMode: false,
  
  setLoading: (loading) => set({ isLoading: loading }),
  setError: (error) => set({ error }),
  setEmergencyMode: (mode) => set({ emergencyMode: mode }),
}));
