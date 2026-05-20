'use client';
import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Trash2 } from 'lucide-react';
import { useTickets } from '@/hooks/useTickets';
import { useToast } from '@/components/ui/Toast';
import TicketForm from '@/components/boletas/TicketForm';
import ConfirmModal from '@/components/ui/ConfirmModal';
import type { Ticket, CreateTicketPayload } from '@/types';
import { formatDate, formatAmount } from '@/lib/utils';

export default function EditBoletaPage() {
  const params  = useParams<{ id: string }>();
  const router  = useRouter();
  const toast   = useToast();
  const { getTicket, updateTicket, deleteTicket } = useTickets();

  const [ticket,    setTicket]    = useState<Ticket | null>(null);
  const [loading,   setLoading]   = useState(true);
  const [saving,    setSaving]    = useState(false);
  const [deleting,  setDeleting]  = useState(false);
  const [showDel,   setShowDel]   = useState(false);
  const [error,     setError]     = useState<string | null>(null);

  useEffect(() => {
    if (!params.id) return;
    getTicket(params.id)
      .then(setTicket)
      .catch(e => setError(e instanceof Error ? e.message : 'No encontrado'))
      .finally(() => setLoading(false));
  }, [params.id, getTicket]);

  async function handleSubmit(payload: CreateTicketPayload) {
    if (!ticket) return;
    setSaving(true);
    try {
      await updateTicket(ticket.id, payload);
      toast.success('💾 Cambios guardados');
      router.push('/dashboard/boletas');
    } catch (e: unknown) {
      toast.error(e instanceof Error ? e.message : 'Error al guardar');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!ticket) return;
    setDeleting(true);
    try {
      await deleteTicket(ticket.id);
      toast.success(`Boleta "${ticket.title}" eliminada`);
      router.push('/dashboard/boletas');
    } catch (e: unknown) {
      toast.error(e instanceof Error ? e.message : 'Error al eliminar');
    } finally {
      setDeleting(false);
    }
  }

  if (loading) {
    return (
      <div style={{ maxWidth: 760, margin: '0 auto' }}>
        <div className="skeleton" style={{ height: 36, width: 120, borderRadius: 8, marginBottom: '1rem' }} />
        <div className="skeleton" style={{ height: 400, borderRadius: 18 }} />
      </div>
    );
  }

  if (error || !ticket) {
    return (
      <div className="empty-state">
        <div className="empty-icon">🔍</div>
        <p className="empty-title">Boleta no encontrada</p>
        <p className="empty-desc">{error ?? 'No se pudo cargar esta boleta.'}</p>
        <Link href="/dashboard/boletas" className="btn btn-primary">Volver a mis boletas</Link>
      </div>
    );
  }

  return (
    <>
      <div className="section-header" style={{ marginBottom: '1.5rem' }}>
        <div>
          <Link href="/dashboard/boletas" className="btn btn-ghost btn-sm" style={{ marginBottom: '0.5rem', paddingLeft: 0 }}>
            <ArrowLeft size={15} /> Volver
          </Link>
          <h1 className="section-title" style={{ fontSize: '1.5rem' }}>✏️ Editar boleta</h1>
          <p className="section-subtitle">
            Creada el {formatDate(ticket.createdAt)}
            {ticket.amount != null && ` · ${formatAmount(ticket.amount)}`}
          </p>
        </div>
        <button className="btn btn-danger btn-sm" onClick={() => setShowDel(true)}>
          <Trash2 size={14} /> Eliminar
        </button>
      </div>

      <div className="card" style={{ maxWidth: 760, margin: '0 auto' }}>
        <TicketForm
          initial={ticket}
          onSubmit={handleSubmit}
          loading={saving}
          onCancel={() => router.push('/dashboard/boletas')}
        />
      </div>

      {showDel && (
        <ConfirmModal
          title="Eliminar boleta"
          message={`¿Seguro que quieres eliminar "${ticket.title}"? Esta acción es permanente.`}
          confirmLabel="Sí, eliminar"
          loading={deleting}
          onConfirm={handleDelete}
          onCancel={() => setShowDel(false)}
        />
      )}
    </>
  );
}
