import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AuthState {
  token: string | null;
  username: string | null;
  roles: string[]; // Stores the List<String> from your User entity
  setAuth: (token: string, username: string, roles: string[]) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      username: null,
      roles: [],
      setAuth: (token, username, roles) => set({ token, username, roles }),
      logout: () => {
        set({ token: null, username: null, roles: [] });
        localStorage.removeItem('auth-storage');
      },
    }),
    { name: 'auth-storage' }
  )
);