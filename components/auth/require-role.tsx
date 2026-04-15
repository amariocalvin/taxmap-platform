"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/auth-store";
import type { UserRole } from "@/types";
import { Loader2 } from "lucide-react";

interface RequireRoleProps {
  children: React.ReactNode;
  roles: UserRole | UserRole[];
  fallback?: React.ReactNode;
  redirectTo?: string;
}

export function RequireRole({
  children,
  roles,
  fallback,
  redirectTo = "/dashboard",
}: RequireRoleProps) {
  const router = useRouter();
  const { isAuthenticated, hasAnyRole } = useAuthStore();
  const [isChecking, setIsChecking] = useState(true);
  const [hasAccess, setHasAccess] = useState(false);

  useEffect(() => {
    const allowedRoles = Array.isArray(roles) ? roles : [roles];

    if (!isAuthenticated) {
      router.push("/login");
      return;
    }

    if (hasAnyRole(allowedRoles)) {
      setHasAccess(true);
    } else if (redirectTo) {
      router.push(redirectTo);
    }

    setIsChecking(false);
  }, [isAuthenticated, hasAnyRole, roles, router, redirectTo]);

  if (isChecking) {
    return (
      <div className="flex h-[50vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!hasAccess) {
    return fallback || null;
  }

  return <>{children}</>;
}

interface RequireAuthProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export function RequireAuth({ children, fallback }: RequireAuthProps) {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
    }
    setIsChecking(false);
  }, [isAuthenticated, router]);

  if (isChecking) {
    return (
      <div className="flex h-[50vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return fallback || null;
  }

  return <>{children}</>;
}

interface RoleGateProps {
  children: React.ReactNode;
  roles: UserRole | UserRole[];
  fallback?: React.ReactNode;
}

export function RoleGate({ children, roles, fallback = null }: RoleGateProps) {
  const { hasAnyRole } = useAuthStore();
  const allowedRoles = Array.isArray(roles) ? roles : [roles];

  if (!hasAnyRole(allowedRoles)) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
}
