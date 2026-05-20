'use client';
import { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import { Plus, ChevronLeft, ChevronRight } from 'lucide-react';
import { useTickets } from '@/hooks/useTickets';
import { useToast } from '@/components/ui/Toast';
import TicketCard from '@/components/boletas/TicketCard';
import TicketFiltersBar from '@/components/boletas/TicketFilters';
import ConfirmModal from '@/components/ui/ConfirmModal';
import type { Ticket, TicketFilters } from '@/types';

export default function BoletasPage() {
  const { tickets, meta, loading, error, fetchTickets, deleteTicket } = useTickets();
  const toast = useToast();

  const [filters, setFilters] = useState<TicketFilters>({ page: 1, pageSize: 12 });
  const [toDelete, setToDelete] = useState<Ticket | null>(null);
  const [deleting, setDeleting] = useState(false);

  const load = useCallback(() => {
    fetchTickets(filters);
  }, [fetchTickets, filters]);

  useEffect(() => { load(); }, [load]);

  async function handleDelete() {
    if (!toDelete) return;
    setDeleting(true);
    try {
      await deleteTicket(toDelete.id);
      toast.success(`Boleta "${toDelete.title}" eliminada`);
      setToDelete(null);
      load();
    } catch (e: unknown) {
      toast.error(e instanceof Error ? e.message : 'Error al eliminar');
    } finally {
      setDeleting(false);
    }
  }

  function setPage(page: number) {
    setFilters(prev => ({ ...prev, page }));
  }

  const Skeleton = () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(320px,1fr))', gap: '1rem' }}>
      {[1,2,3,4,5,6].map(i => (
        <div key={i} className="skeleton" style={{ height: 180, borderRadius: 18 }} />
      ))}
    </div>
  );

  return (
    <>
      {/* Header */}
      <div className="section-header">
        <div>
          <h1 className="section-title" style={{ fontSize: '1.5rem' }}>🎟 Mis boletas</h1>
          <p className="section-subtitle">
            {meta ? `${meta.total} boleta${meta.total !== 1 ? 's' : ''} registrada${meta.total !== 1 ? 's' : ''}` : ''}
          </p>
        </div>
        <Link href="/dashboard/boletas/nueva" className="btn btn-primary">
          <Plus size={16} /> Nueva boleta
        </Link>
      </div>

      {/* Filtros */}
      <TicketFiltersBar filters={filters} onChange={setFilters} />

      {/* Error */}
      {error && (
        <div className="alert alert-error" style={{ marginBottom: '1rem' }}>
          ⚠️ {error}
        </div>
      )}

      {/* Contenido */}
      {loading ? (
        <Skeleton />
      ) : tickets.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🎰</div>
          <p className="empty-title">No hay boletas</p>
          <p className="empty-desc">
            {filters.q || filters.status || filters.gameType
              ? 'No encontramos resultados con esos filtros.'
              : 'Aún no has registrado ninguna boleta.'}
          </p>
          <Link href="/dashboard/boletas/nueva" className="btn btn-primary">
            <Plus size={16} /> Registrar boleta
          </Link>
        </div>
      ) : (
        <div className="tickets-grid">
          {tickets.map(t => (
            <TicketCard key={t.id} ticket={t} onDelete={setToDelete} />
          ))}
        </div>
      )}

      {/* Paginación */}
      {meta && meta.totalPages > 1 && (
        <div className="pagination">
          <button
            className="pagination-btn"
            disabled={filters.page === 1}
            onClick={() => setPage((filters.page ?? 1) - 1)}
            id="page-prev"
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
                id={`page-${p}`}
              >
                {p}
              </button>
            ))
          }

          <button
            className="pagination-btn"
            disabled={filters.page === meta.totalPages}
            onClick={() => setPage((filters.page ?? 1) + 1)}
            id="page-next"
          >
            <ChevronRight size={16} />
          </button>

          <span className="pagination-info">
            Página {filters.page} de {meta.totalPages}
          </span>
        </div>
      )}

      {/* Modal confirmar eliminación */}
      {toDelete && (
        <ConfirmModal
          title="Eliminar boleta"
          message={`¿Estás seguro de que quieres eliminar "${toDelete.title}"? Esta acción no se puede deshacer.`}
          confirmLabel="Sí, eliminar"
          loading={deleting}
          onConfirm={handleDelete}
          onCancel={() => setToDelete(null)}
        />
      )}
    </>
  );
}
