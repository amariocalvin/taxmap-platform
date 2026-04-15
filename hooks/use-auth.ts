"use client";

import { useAuthStore } from "@/store/auth-store";
import { useRouter } from "next/navigation";
import { useCallback } from "react";
import type { UserRole } from "@/types";

export function useAuth() {
  const router = useRouter();
  const { user, isAuthenticated, login, logout, hasRole, hasAnyRole } = useAuthStore();

  const signOut = useCallback(() => {
    logout();
    router.push("/login");
  }, [logout, router]);

  const requireAuth = useCallback(() => {
    if (!isAuthenticated) {
      router.push("/login");
      return false;
    }
    return true;
  }, [isAuthenticated, router]);

  const requireRole = useCallback(
    (roles: UserRole | UserRole[]) => {
      if (!isAuthenticated) {
        router.push("/login");
        return false;
      }
      const allowedRoles = Array.isArray(roles) ? roles : [roles];
      if (!hasAnyRole(allowedRoles)) {
        router.push("/dashboard");
        return false;
      }
      return true;
    },
    [isAuthenticated, hasAnyRole, router]
  );

  return {
    user,
    isAuthenticated,
    login,
    logout: signOut,
    hasRole,
    hasAnyRole,
    requireAuth,
    requireRole,
  };
}
