'use client';
// ============================================================
// components/ui/ConfirmModal.tsx – Modal de confirmación
// ============================================================
import { AlertTriangle, X } from 'lucide-react';

interface Props {
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
  confirmLabel?: string;
  loading?: boolean;
}

export default function ConfirmModal({
  title, message, onConfirm, onCancel, confirmLabel = 'Eliminar', loading,
}: Props) {
  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal" style={{ maxWidth: 400 }} onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <span style={{ color: 'var(--clr-lost)' }}><AlertTriangle size={20} /></span>
            <h2 className="modal-title">{title}</h2>
          </div>
          <button className="modal-close" onClick={onCancel}><X size={16} /></button>
        </div>
        <p style={{ color: 'var(--clr-text-2)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
          {message}
        </p>
        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
          <button className="btn btn-secondary" onClick={onCancel} disabled={loading}>Cancelar</button>
          <button className="btn btn-danger" onClick={onConfirm} disabled={loading}>
            {loading ? '...' : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
