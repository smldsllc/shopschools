"use client";
import { useUser } from '@clerk/nextjs';

export function RoleGate({ allow, children }: { allow: Array<'admin'|'school'>; children: React.ReactNode }) {
  const { user } = useUser();
  const role = (user?.publicMetadata?.role as string) || 'school';
  if (!allow.includes(role as any)) {
    return null;
  }
  return <>{children}</>;
}