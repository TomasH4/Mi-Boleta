'use client';
// ============================================================
// components/boletas/TicketCard.tsx
// ============================================================
import Link from 'next/link';
import { Calendar, Hash, MapPin, DollarSign, Pencil, Trash2 } from 'lucide-react';
import type { Ticket } from '@/types';
import { formatDate, formatAmount } from '@/lib/utils';

interface Props {
  ticket: Ticket;
  onDelete: (ticket: Ticket) => void;
}

const STATUS_CLASS: Record<string, string> = {
  Pendiente: 'badge-pending',
  Ganado:    'badge-won',
  Perdido:   'badge-lost',
};

const STATUS_DOT: Record<string, string> = {
  Pendiente: '🟡',
  Ganado:    '🟢',
  Perdido:   '🔴',
};

export default function TicketCard({ ticket, onDelete }: Props) {
  return (
    <div className="ticket-card">
      {/* Header */}
      <div className="ticket-card-header">
        <div style={{ flex: 1, minWidth: 0 }}>
          <h3 className="ticket-title">{ticket.title}</h3>
          <div style={{ marginTop: '0.4rem', display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
            <span className="badge-type">{ticket.gameType}</span>
            <span className={`badge ${STATUS_CLASS[ticket.status]}`}>
              {STATUS_DOT[ticket.status]} {ticket.status}
            </span>
          </div>
        </div>
      </div>

      {/* Meta info */}
      <div className="ticket-meta">
        <span className="ticket-meta-item">
          <Calendar size={13} /> {formatDate(ticket.gameDate)}
        </span>
        {ticket.gameNumber && (
          <span className="ticket-meta-item">
            <Hash size={13} /> #{ticket.gameNumber}
          </span>
        )}
        {ticket.amount != null && (
          <span className="ticket-meta-item">
            <DollarSign size={13} /> {formatAmount(ticket.amount)}
          </span>
        )}
        {ticket.place && (
          <span className="ticket-meta-item">
            <MapPin size={13} /> {ticket.place}
          </span>
        )}
      </div>

      {ticket.notes && (
        <p style={{
          fontSize: '0.8rem',
          color: 'var(--clr-text-2)',
          fontStyle: 'italic',
          borderTop: '1px solid var(--clr-border)',
          paddingTop: '0.6rem',
          marginTop: '0.1rem',
        }}>
          {ticket.notes}
        </p>
      )}

      {/* Actions */}
      <div className="ticket-actions">
        <Link href={`/dashboard/boletas/${ticket.id}`} className="btn btn-secondary btn-sm">
          <Pencil size={13} /> Editar
        </Link>
        <button className="btn btn-danger btn-sm" onClick={() => onDelete(ticket)}>
          <Trash2 size={13} /> Eliminar
        </button>
      </div>
    </div>
  );
}
