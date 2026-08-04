export interface Doctor {
  id: string;
  fullName: string;
  email: string;
  [key: string]: unknown;
}

const TOKEN_KEY = 'opd_token';
const DOCTOR_KEY = 'opd_doctor';

export function setAuth(token: string, doctor: Doctor) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(DOCTOR_KEY, JSON.stringify(doctor));
}

export function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function getDoctor(): Doctor | null {
  if (typeof window === 'undefined') return null;
  const stored = localStorage.getItem(DOCTOR_KEY);
  if (!stored) return null;
  try {
    return JSON.parse(stored) as Doctor;
  } catch {
    return null;
  }
}

export function clearAuth() {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(DOCTOR_KEY);
}

export function getAuthHeader(): Record<string, string> {
  const token = getToken();
  if (!token) return {};
  return { Authorization: `Bearer ${token}` };
}
