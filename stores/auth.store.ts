import { create } from 'zustand';

interface AuthState {
  isAuth: boolean;
  login: (u: string, p: string) => boolean;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isAuth: false,

  login: (u, p) => {
    if (u === 'admin' && p === '123456') {
      set({ isAuth: true });
      return true;
    }
    return false;
  },

  logout: () => set({ isAuth: false }),
}));
