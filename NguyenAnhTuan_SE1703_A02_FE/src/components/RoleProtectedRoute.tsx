import React from 'react';
import { Navigate } from 'react-router-dom';
import useAuthStore from '../stores/useAuthStore';

type Props = {
  children: React.ReactNode;
  allowedRoles: string[];
};

const RoleProtectedRoute = ({ children, allowedRoles }: Props) => {
  const accessToken = useAuthStore((s) => s.accessToken);
  const user = useAuthStore((s) => s.user);

  if (!accessToken) return <Navigate to="/login" replace />;

  const rawRole = (user && (user.role ?? user?.roles ?? user?.roleName)) ?? null;
  const normalizeRole = (v: any): string | null => {
    if (v === null || v === undefined) return null;
    if (Array.isArray(v)) return normalizeRole(v[0]);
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
  const roleStr = normalizeRole(rawRole);
  if (!roleStr || !allowedRoles.includes(roleStr)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <>{children}</>;
};

export default RoleProtectedRoute;
