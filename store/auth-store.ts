import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { User, UserRole } from '@/types';

// Cookie utilities
function setCookie(name: string, value: string, days: number = 7) {
  if (typeof document === 'undefined') return;
  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Lax`;
}

function deleteCookie(name: string) {
  if (typeof document === 'undefined') return;
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
}

function getCookie(name: string): string | null {
  if (typeof document === 'undefined') return null;
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) {
    return decodeURIComponent(parts.pop()?.split(';').shift() || '');
  }
  return null;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (user: User, token: string) => void;
  logout: () => void;
  setLoading: (loading: boolean) => void;
  updateUser: (user: Partial<User>) => void;
  hasRole: (roles: UserRole[]) => boolean;
  hasAnyRole: (roles: UserRole[]) => boolean;
  hasPermission: (permission: string) => boolean;
  initializeAuth: () => void;
}

const PERMISSIONS: Record<UserRole, string[]> = {
  ADMIN: [
    'users:read', 'users:write', 'users:delete',
    'taxpayers:read', 'taxpayers:write', 'taxpayers:delete',
    'zones:read', 'zones:write', 'zones:delete',
    'centers:read', 'centers:write', 'centers:delete',
    'payments:read', 'payments:write', 'payments:delete',
    'visits:read', 'visits:write', 'visits:delete', 'visits:approve',
    'audit:read',
    'analytics:read',
    'fiscal-years:read', 'fiscal-years:write',
  ],
  CENTER_MANAGER: [
    'taxpayers:read', 'taxpayers:write',
    'zones:read',
    'centers:read',
    'payments:read', 'payments:write',
    'visits:read', 'visits:write', 'visits:approve',
    'analytics:read',
  ],
  FIELD_AGENT: [
    'taxpayers:read',
    'zones:read',
    'visits:read', 'visits:write',
  ],
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: true,

      initializeAuth: () => {
        // Check if we have a cookie token on mount
        const cookieToken = getCookie('access_token');
        const state = get();
        
        if (cookieToken && state.user) {
          set({ isAuthenticated: true, isLoading: false });
        } else if (!cookieToken) {
          // No cookie means not authenticated
          set({ user: null, token: null, isAuthenticated: false, isLoading: false });
        } else {
          set({ isLoading: false });
        }
      },

      login: (user: User, token: string) => {
        // Set the cookie for proxy.ts to read
        setCookie('access_token', token, 7);
        
        set({
          user,
          token,
          isAuthenticated: true,
          isLoading: false,
        });
      },

      logout: () => {
        // Remove the cookie
        deleteCookie('access_token');
        
        set({
          user: null,
          token: null,
          isAuthenticated: false,
          isLoading: false,
        });
      },

      setLoading: (loading: boolean) => {
        set({ isLoading: loading });
      },

      updateUser: (userData: Partial<User>) => {
        const currentUser = get().user;
        if (currentUser) {
          set({
            user: { ...currentUser, ...userData },
          });
        }
      },

      hasRole: (roles: UserRole[]) => {
        const user = get().user;
        if (!user) return false;
        return roles.includes(user.role);
      },

      hasAnyRole: (roles: UserRole[]) => {
        const user = get().user;
        if (!user) return false;
        return roles.some((role) => user.role === role);
      },

      hasPermission: (permission: string) => {
        const user = get().user;
        if (!user) return false;
        const userPermissions = PERMISSIONS[user.role] || [];
        return userPermissions.includes(permission);
      },
    }),
    {
      name: 'taxmap-auth',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);

// Demo users for UI testing
export const DEMO_USERS: User[] = [
  {
    id: '1',
    email: 'admin@taxmap.gov',
    name: 'Jean Rakoto',
    role: 'ADMIN',
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: '2',
    email: 'manager@taxmap.gov',
    name: 'Marie Rabe',
    role: 'CENTER_MANAGER',
    centerId: 'center-1',
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: '3',
    email: 'agent@taxmap.gov',
    name: 'Paul Andria',
    role: 'FIELD_AGENT',
    centerId: 'center-1',
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
];
