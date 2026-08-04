import { getAuthHeader, type Doctor } from './auth';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || '';

export interface ApiResult<T> {
  success: boolean;
  data?: T;
  error?: string;
}

async function apiCall<T>(
  method: string,
  path: string,
  body?: unknown
): Promise<ApiResult<T>> {
  try {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...getAuthHeader(),
    };

    const response = await fetch(`${API_BASE}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });

    const json = await response.json().catch(() => null);

    if (!response.ok) {
      return {
        success: false,
        error: json?.message || `Request failed (${response.status})`,
      };
    }

    return {
      success: true,
      data: json as T,
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Network error',
    };
  }
}

export interface RegisterPayload {
  fullName: string;
  email: string;
  password: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface AuthResponse {
  success: boolean;
  token: string;
  doctor: Doctor;
}

export interface ProfileResponse {
  success: boolean;
  doctor: Doctor;
}

export interface ClinicResponse {
  success: boolean;
  clinic: {
    name: string;
    status: string;
    hours?: string;
    [key: string]: unknown;
  } | null;
}

export interface ReservePayload {
  patientName: string;
  phone: string;
  age: number;
  gender: string;
  emergency?: boolean;
}

export interface TokenStatus {
  patientName: string;
  tokenNumber: number;
  currentToken: number;
  peopleAhead: number;
  estimatedTime: string | number;
  emergency: boolean;
  status: string;
  [key: string]: unknown;
}

export interface CurrentPatient {
  patientName: string;
  tokenNumber: number;
  [key: string]: unknown;
}

export interface CurrentQueueResponse {
  currentToken: number;
  nextToken: number;
  paused: boolean;
  clinicStatus: string;
  waitingPatients: number;
  emergencyPatients: number;
  currentPatient: CurrentPatient | null;
  [key: string]: unknown;
}

export interface DashboardResponse {
  currentToken: number;
  nextToken: number;
  totalPatients: number;
  waitingPatients: number;
  completedPatients: number;
  emergencyPatients: number;
  currentPatient: CurrentPatient | null;
  paused: boolean;
  clinicStatus: string;
  [key: string]: unknown;
}

export interface WaitingPatient {
  id?: string;
  _id?: string;
  tokenNumber: number;
  patientName: string;
  phone: string;
  age: number;
  gender: string;
  emergency: boolean;
  status: string;
  [key: string]: unknown;
}

export interface WaitingResponse {
  patients: WaitingPatient[];
}

export const api = {
  auth: {
    register: (data: RegisterPayload) => apiCall<AuthResponse>('POST', '/api/auth/register', data),
    login: (data: LoginPayload) => apiCall<AuthResponse>('POST', '/api/auth/login', data),
    profile: () => apiCall<ProfileResponse>('GET', '/api/auth/profile'),
  },
  clinic: {
    get: () => apiCall<ClinicResponse>('GET', '/api/clinic'),
  },
  token: {
    reserve: (data: ReservePayload) => apiCall<TokenStatus>('POST', '/api/token/reserve', data),
    search: (phone: string) => apiCall<TokenStatus>('POST', '/api/token/search', { phone }),
    current: () => apiCall<CurrentQueueResponse>('GET', '/api/token/current'),
    dashboard: () => apiCall<DashboardResponse>('GET', '/api/token/dashboard'),
    waiting: () => apiCall<WaitingResponse>('GET', '/api/token/waiting'),
    next: () => apiCall<DashboardResponse>('PUT', '/api/token/next'),
    skip: () => apiCall<DashboardResponse>('PUT', '/api/token/skip'),
    pause: () => apiCall<DashboardResponse>('PUT', '/api/token/pause'),
    resume: () => apiCall<DashboardResponse>('PUT', '/api/token/resume'),
    cancel: (id: string) => apiCall<DashboardResponse>('PUT', `/api/token/cancel/${id}`),
  },
};
