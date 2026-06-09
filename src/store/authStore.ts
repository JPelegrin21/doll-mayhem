import { create } from 'zustand';

interface AuthState {
  token: string | null;
  // TODO: cuando conectemos con Doll.Server, añadir:
  // user: { email: string; name: string; picture: string } | null;
  // Y cambiar token por isAuthenticated: boolean
  // (el JWT viajará en httpOnly cookie, el store solo guardará datos de UI)
  setToken: (token: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  setToken: (token) => set({ token }),
  logout: () => set({ token: null }),
}));
