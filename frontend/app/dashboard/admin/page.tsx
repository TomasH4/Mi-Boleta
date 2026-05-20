'use client';
import { useEffect, useState, useCallback } from 'react';
import { ShieldCheck, ChevronLeft, ChevronRight, AlertTriangle } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useAdmin } from '@/hooks/useAdmin';
import type { TicketFilters, GameType, TicketStatus } from '@/types';
import { formatDate, formatAmount } from '@/lib/utils';
import { Search, X } from 'lucide-react';

const GAME_TYPES: GameType[] = ['Lotería', 'Rifa', 'Sorteo', 'Boleta', 'Juego ocasional'];
const STATUSES:   TicketStatus[] = ['Pendiente', 'Ganado', 'Perdido'];

const STATUS_CLASS: Record<string, string> = {
  Pendiente: 'badge-pending', Ganado: 'badge-won', Perdido: 'badge-lost',
};

export default function AdminPage() {
  const { isAdmin, loading: authLoading } = useAuth();
  const { tickets, meta, loading, error, fetchAll } = useAdmin();

  const [filters, setFilters] = useState<TicketFilters>({ page: 1, pageSize: 15 });
  const [q, setQ] = useState('');

  const load = useCallback(() => {
    fetchAll(filters);
  }, [fetchAll, filters]);

  useEffect(() => { load(); }, [load]);

  // Debounce de búsqueda
  useEffect(() => {
    const timer = setTimeout(() => {
      setFilters(prev => ({ ...prev, q: q || undefined, page: 1 }));
    }, 400);
    return () => clearTimeout(timer);
  }, [q]);

  const set = <K extends keyof TicketFilters>(key: K, value: TicketFilters[K]) =>
    setFilters(prev => ({ ...prev, [key]: value, page: 1 }));

  const setPage = (page: number) => setFilters(prev => ({ ...prev, page }));

  if (authLoading) return null;

  if (!isAdmin) {
    return (
      <div className="empty-state">
        <AlertTriangle size={48} style={{ opacity: 0.4, marginBottom: '1rem', color: 'var(--clr-lost)' }} />
        <p className="empty-title">Acceso restringido</p>
        <p className="empty-desc">Necesitas permisos de administrador para ver esta página.</p>
      </div>
    );
  }

  return (
    <>
      {/* Header */}
      <div className="section-header" style={{ marginBottom: '1.5rem' }}>
        <div>
          <h1 className="section-title" style={{ fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <ShieldCheck size={24} style={{ color: 'var(--clr-primary-lt)' }} />
            Panel de administrador
          </h1>
          <p className="section-subtitle">
            Todos los tickets de todos los usuarios
            {meta ? ` · ${meta.total} total` : ''}
          </p>
        </div>
      </div>

      {/* Filtros */}
      <div className="filters-bar">
        {/* Búsqueda */}
        <div className="search-input-wrap">
          <Search size={15} className="search-icon" />
          <input
            id="admin-search"
            className="input"
            type="text"
            placeholder="Buscar por nombre, número, email..."
            value={q}
            onChange={e => setQ(e.target.value)}
          />
        </div>

        <div className="filter-group">
          <label className="filter-label" htmlFor="admin-status">Estado</label>
          <select
            id="admin-status"
            className="input"
            value={filters.status ?? ''}
            onChange={e => set('status', (e.target.value as TicketStatus) || undefined)}
          >
            <option value="">Todos</option>
            {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        <div className="filter-group">
          <label className="filter-label" htmlFor="admin-type">Tipo</label>
          <select
            id="admin-type"
            className="input"
            value={filters.gameType ?? ''}
            onChange={e => set('gameType', (e.target.value as GameType) || undefined)}
          >
            <option value="">Todos</option>
            {GAME_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>

        {(q || filters.status || filters.gameType) && (
          <button
            className="btn btn-ghost btn-sm"
            onClick={() => { setQ(''); setFilters({ page: 1, pageSize: 15 }); }}
          >
            <X size={14} /> Limpiar
          </button>
        )}
      </div>

      {/* Error */}
      {error && (
        <div className="alert alert-error" style={{ marginBottom: '1rem' }}>⚠️ {error}</div>
      )}

      {/* Tabla */}
      {loading ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="skeleton" style={{ height: 52, borderRadius: 8 }} />
          ))}
        </div>
      ) : tickets.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📭</div>
          <p className="empty-title">Sin resultados</p>
          <p className="empty-desc">No se encontraron tickets con esos filtros.</p>
        </div>
      ) : (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Nombre del sorteo</th>
                <th>Tipo</th>
                <th>Estado</th>
                <th>Número</th>
                <th>Fecha sorteo</th>
                <th>Valor</th>
                <th>Dueño</th>
              </tr>
            </thead>
            <tbody>
              {tickets.map(t => (
                <tr key={t.id}>
                  <td>
                    <span style={{ fontWeight: 600 }}>{t.title}</span>
                    {t.place && (
                      <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--clr-text-2)' }}>
                        📍 {t.place}
                      </span>
                    )}
                  </td>
                  <td><span className="badge-type">{t.gameType}</span></td>
                  <td>
                    <span className={`badge ${STATUS_CLASS[t.status]}`} style={{ fontSize: '0.7rem' }}>
                      {t.status}
                    </span>
                  </td>
                  <td style={{ color: 'var(--clr-text-2)', fontFamily: 'monospace' }}>
                    {t.gameNumber ? `#${t.gameNumber}` : '—'}
                  </td>
                  <td style={{ color: 'var(--clr-text-2)', whiteSpace: 'nowrap' }}>
                    {formatDate(t.gameDate)}
                  </td>
                  <td style={{ color: 'var(--clr-gold)', fontWeight: 600 }}>
                    {t.amount != null ? formatAmount(t.amount) : '—'}
                  </td>
                  <td>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.1rem' }}>
                      <span style={{ fontWeight: 600, fontSize: '0.85rem' }}>{t.owner.name}</span>
                      <span style={{ fontSize: '0.72rem', color: 'var(--clr-text-2)' }}>{t.owner.email}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Paginación */}
      {meta && meta.totalPages > 1 && (
        <div className="pagination">
          <button
            className="pagination-btn"
            disabled={filters.page === 1}
            onClick={() => setPage((filters.page ?? 1) - 1)}
            id="admin-page-prev"
          >
            <ChevronLeft size={16} />
          </button>

          {Array.from({ length: meta.totalPages }, (_, i) => i + 1)
            .filter(p => Math.abs(p - (filters.page ?? 1)) <= 2)
            .map(p => (
              <button
                key={p}
                className={`pagination-btn ${p === filters.page ? 'active' : ''}`}
                onClick={() => setPage(p)}
                id={`admin-page-${p}`}
              >
                {p}
              </button>
            ))
          }

          <button
            className="pagination-btn"
            disabled={filters.page === meta.totalPages}
            onClick={() => setPage((filters.page ?? 1) + 1)}
            id="admin-page-next"
          >
            <ChevronRight size={16} />
          </button>

          <span className="pagination-info">
            Página {filters.page} de {meta.totalPages} · {meta.total} registros
          </span>
        </div>
      )}
    </>
  );
}
