'use client';
// ============================================================
// hooks/useTickets.ts – CRUD completo de boletas
// ============================================================
import { useState, useCallback } from 'react';
import { ticketsApi } from '@/lib/api';
import type {
  Ticket,
  TicketFilters,
  CreateTicketPayload,
  UpdateTicketPayload,
} from '@/types';

interface PaginationMeta {
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export function useTickets() {
  const [tickets,  setTickets]  = useState<Ticket[]>([]);
  const [meta,     setMeta]     = useState<PaginationMeta | null>(null);
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState<string | null>(null);

  const fetchTickets = useCallback(async (filters: TicketFilters = {}) => {
    setLoading(true);
    setError(null);
    try {
      const res = await ticketsApi.list(filters);
      setTickets(res.data);
      setMeta(res.meta);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Error al cargar boletas');
    } finally {
      setLoading(false);
    }
  }, []);

  const createTicket = useCallback(async (payload: CreateTicketPayload): Promise<Ticket> => {
    const res = await ticketsApi.create(payload);
    return res.data;
  }, []);

  const updateTicket = useCallback(async (id: string, payload: UpdateTicketPayload): Promise<Ticket> => {
    const res = await ticketsApi.update(id, payload);
    return res.data;
  }, []);

  const deleteTicket = useCallback(async (id: string): Promise<void> => {
    await ticketsApi.remove(id);
    setTickets(prev => prev.filter(t => t.id !== id));
  }, []);

  const getTicket = useCallback(async (id: string): Promise<Ticket> => {
    const res = await ticketsApi.getById(id);
    return res.data;
  }, []);

  return {
    tickets,
    meta,
    loading,
    error,
    fetchTickets,
    createTicket,
    updateTicket,
    deleteTicket,
    getTicket,
  };
}
