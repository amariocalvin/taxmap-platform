import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { User, UserRole } from '@/types';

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

      login: (user: User, token: string) => {
        set({
          user,
          token,
          isAuthenticated: true,
          isLoading: false,
        });
      },

      logout: () => {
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
