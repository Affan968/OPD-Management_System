'use client';

import { useCallback, useEffect, useState } from 'react';
import { getToken, getDoctor, setAuth, clearAuth, type Doctor } from '@/lib/auth';

export function useAuth() {
  const [token, setToken] = useState<string | null>(null);
  const [doctor, setDoctor] = useState<Doctor | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setToken(getToken());
    setDoctor(getDoctor());
    setLoading(false);
  }, []);

  const login = useCallback((newToken: string, newDoctor: Doctor) => {
    setAuth(newToken, newDoctor);
    setToken(newToken);
    setDoctor(newDoctor);
  }, []);

  const logout = useCallback(() => {
    clearAuth();
    setToken(null);
    setDoctor(null);
  }, []);

  return {
    token,
    doctor,
    loading,
    isAuthenticated: token !== null,
    login,
    logout,
  };
}
