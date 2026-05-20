// ============================================================
// Tipos del dominio – Mi Boleta
// ============================================================

export type UserRole = 'user' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  createdAt: string;
}

// ——— Enums de Ticket ———
export type GameType =
  | 'Lotería'
  | 'Rifa'
  | 'Sorteo'
  | 'Boleta'
  | 'Juego ocasional';

export type TicketStatus = 'Pendiente' | 'Ganado' | 'Perdido';

export interface Ticket {
  id: string;
  userId: string;
  title: string;
  gameType: GameType;
  gameNumber?: string | null;
  gameDate: string; // ISO 8601
  amount?: number | null;
  place?: string | null;
  status: TicketStatus;
  notes?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface AdminTicket extends Ticket {
  owner: {
    id: string;
    name: string;
    email: string;
  };
}

// ——— Payloads para crear/editar ———
export interface CreateTicketPayload {
  title: string;
  gameType: GameType;
  gameDate: string;
  status: TicketStatus;
  gameNumber?: string;
  amount?: number;
  place?: string;
  notes?: string;
}

export type UpdateTicketPayload = Partial<CreateTicketPayload>;

// ——— Respuestas de la API ———
export interface ApiResponse<T> {
  data: T;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    total: number;
    page: number;
    pageSize: number;
    totalPages: number;
  };
}

// ——— Auth ———
export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

// ——— Filtros de tickets ———
export interface TicketFilters {
  status?: TicketStatus;
  gameType?: GameType;
  q?: string;
  page?: number;
  pageSize?: number;
}
