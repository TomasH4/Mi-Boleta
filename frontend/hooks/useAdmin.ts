'use client';
// ============================================================
// hooks/useAdmin.ts – Tickets de todos los usuarios (admin)
// ============================================================
import { useState, useCallback } from 'react';
import { adminApi } from '@/lib/api';
import type { AdminTicket, TicketFilters } from '@/types';

interface PaginationMeta {
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export function useAdmin() {
  const [tickets,  setTickets]  = useState<AdminTicket[]>([]);
  const [meta,     setMeta]     = useState<PaginationMeta | null>(null);
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState<string | null>(null);

  const fetchAll = useCallback(async (filters: TicketFilters & { userId?: string } = {}) => {
    setLoading(true);
    setError(null);
    try {
      const res = await adminApi.listAll(filters);
      setTickets(res.data);
      setMeta(res.meta);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Error al cargar tickets de admin');
    } finally {
      setLoading(false);
    }
  }, []);

  return { tickets, meta, loading, error, fetchAll };
}
