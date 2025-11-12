import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { handleLogin } from '../services/auth.service';
import { toast } from 'react-toastify';

type User = any;

type AuthState = {
  accessToken: string | null;
  user: User | null;
  loading: boolean;
  error: string | null;
  login: (payload: { email: string; password: string }) => Promise<User | null>;
  logout: () => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set, _get) => ({
      accessToken: null,
      user: null,
      loading: false,
      error: null,
      login: async (payload: { email: string; password: string }) => {
        set({ loading: true, error: null });
        try {
          const res: any = await handleLogin(payload);
          const token = res?.data?.token ?? res?.token ?? res?.access_token ?? res?.data?.access_token;
          let user = res?.data?.user ?? res?.user ?? null;
          // normalize role (API returns numeric role: 0=admin,1=staff,2=lecture)
          const roleVal = res?.data?.role ?? res?.role ?? res?.data?.data?.role ?? user?.role ?? null;
          const mapRole = (v: any): string | null => {
            if (v === null || v === undefined) return null;
            if (Array.isArray(v)) return mapRole(v[0]);
            if (typeof v === 'number') {
              if (v === 0) return 'admin';
              if (v === 1) return 'staff';
              if (v === 2) return 'lecture';
              return null;
            }
            const s = String(v).trim().toLowerCase();
            if (s === '0') return 'Admin';
            if (s === '1') return 'Staff';
            if (s === '2') return 'Lecture';
            if (s === 'admin') return 'admin';
            if (s === 'staff') return 'staff';
            if (s === 'lecture' || s === 'lecturer') return 'lecture';
            return null;
          };
          const mappedRole = mapRole(roleVal);
          if (user) {
            try {
              user = { ...user, role: mappedRole ?? user.role };
            } catch (_) { /* ignore */ }
          } else if (mappedRole) {
            user = { role: mappedRole };
          }
          if (token) {
            try {
              localStorage.setItem('access_token', String(token));
            } catch (e) {
              console.warn(e);
            }
          }
          set({ accessToken: token ?? null, user: user ?? null, loading: false });
          try { toast.success('Đăng nhập thành công'); } catch (_) {}
          return user ?? null;
        } catch (err: any) {
          const message = err?.message ?? err?.raw?.message ?? 'Login failed';
          set({ error: message, loading: false });
          try { toast.error(message); } catch (_) {}
          throw err;
        }
      },
      logout: () => {
        try {
          localStorage.removeItem('access_token');
        } catch (e) {
          /* ignore */
        }
        set({ accessToken: null, user: null });
        try { toast.info('Đã đăng xuất'); } catch (_) {}
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ accessToken: state.accessToken, user: state.user }),
    },
  ),
);

export default useAuthStore;
