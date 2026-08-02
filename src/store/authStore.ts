import { create } from 'zustand';
import { UserRole } from '../types';

interface AuthState {
  accessToken: string | null;
  userRole: UserRole;
  isAuthenticated: boolean;
  setAuth: (token: string, role: UserRole) => void;
  logout: () => void;
  refreshToken: () => Promise<boolean>;
}

export const useAuthStore = create<AuthState>((set) => ({
  accessToken: 'demo_jwt_access_token_2026',
  userRole: 'student',
  isAuthenticated: true,
  setAuth: (token, role) => set({ accessToken: token, userRole: role, isAuthenticated: true }),
  logout: () => set({ accessToken: null, isAuthenticated: false }),
  refreshToken: async () => {
    return true;
  },
}));
