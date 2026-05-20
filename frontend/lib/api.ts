// ============================================================
// lib/api.ts – Cliente HTTP que consume la API REST
// ============================================================
import { authStorage } from '@/lib/auth';
import type {
  ApiResponse,
  PaginatedResponse,
  AuthResponse,
  LoginPayload,
  RegisterPayload,
  Ticket,
  AdminTicket,
  CreateTicketPayload,
  UpdateTicketPayload,
  TicketFilters,
  User,
} from '@/types';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000/api/v1';

// ——— Helper interno ———

async function request<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const token = authStorage.getToken();
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers ?? {}),
  };

  const res = await fetch(`${BASE_URL}${path}`, { ...options, headers });

  if (res.status === 204) return undefined as T;

  const body = await res.json();

  if (!res.ok) {
    throw new Error(body?.error ?? `Error ${res.status}`);
  }

  return body as T;
}

// ============================================================
// Auth
// ============================================================

export const authApi = {
  async login(payload: LoginPayload): Promise<ApiResponse<AuthResponse>> {
    return request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  async register(payload: RegisterPayload): Promise<ApiResponse<User>> {
    return request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },
};

// ============================================================
// Tickets (usuario autenticado)
// ============================================================

function buildQuery(filters: TicketFilters): string {
  const params = new URLSearchParams();
  if (filters.status)   params.set('status',   filters.status);
  if (filters.gameType) params.set('gameType', filters.gameType);
  if (filters.q)        params.set('q',        filters.q);
  if (filters.page)     params.set('page',     String(filters.page));
  if (filters.pageSize) params.set('pageSize', String(filters.pageSize));
  const qs = params.toString();
  return qs ? `?${qs}` : '';
}

export const ticketsApi = {
  async list(filters: TicketFilters = {}): Promise<PaginatedResponse<Ticket>> {
    return request(`/tickets${buildQuery(filters)}`);
  },

  async getById(id: string): Promise<ApiResponse<Ticket>> {
    return request(`/tickets/${id}`);
  },

  async create(payload: CreateTicketPayload): Promise<ApiResponse<Ticket>> {
    return request('/tickets', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  async update(id: string, payload: UpdateTicketPayload): Promise<ApiResponse<Ticket>> {
    return request(`/tickets/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    });
  },

  async remove(id: string): Promise<void> {
    return request(`/tickets/${id}`, { method: 'DELETE' });
  },
};

// ============================================================
// Admin
// ============================================================

export const adminApi = {
  async listAll(filters: TicketFilters & { userId?: string } = {}): Promise<PaginatedResponse<AdminTicket>> {
    const params = new URLSearchParams();
    if (filters.status)   params.set('status',   filters.status);
    if (filters.gameType) params.set('gameType', filters.gameType);
    if (filters.q)        params.set('q',        filters.q);
    if (filters.page)     params.set('page',     String(filters.page));
    if (filters.pageSize) params.set('pageSize', String(filters.pageSize));
    if (filters.userId)   params.set('userId',   filters.userId);
    const qs = params.toString();
    return request(`/admin/tickets${qs ? `?${qs}` : ''}`);
  },
};
