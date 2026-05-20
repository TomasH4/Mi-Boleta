'use client';
// ============================================================
// hooks/useAuth.ts – Estado global de autenticación
// ============================================================
import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { authApi } from '@/lib/api';
import { authStorage } from '@/lib/auth';
import type { User, LoginPayload, RegisterPayload } from '@/types';

export function useAuth() {
  const router = useRouter();
  const [user,    setUser]    = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Inicializar desde localStorage
  useEffect(() => {
    const stored = authStorage.getUser();
    setUser(stored);
    setLoading(false);
  }, []);

  const login = useCallback(async (payload: LoginPayload) => {
    const res = await authApi.login(payload);
    authStorage.setSession(res.data.token, res.data.user);
    setUser(res.data.user);
    router.push('/dashboard');
  }, [router]);

  const register = useCallback(async (payload: RegisterPayload) => {
    await authApi.register(payload);
    // Después de registrar, hacemos login automático
    await login({ email: payload.email, password: payload.password });
  }, [login]);

  const logout = useCallback(() => {
    authStorage.clearSession();
    setUser(null);
    router.push('/login');
  }, [router]);

  return { user, loading, login, register, logout, isAdmin: user?.role === 'admin' };
}
