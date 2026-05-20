'use client';
// ============================================================
// components/boletas/TicketForm.tsx – Formulario crear/editar
// ============================================================
import { useState, useEffect, FormEvent } from 'react';
import { Calendar, Hash, DollarSign, MapPin, FileText, Tag, Activity } from 'lucide-react';
import type { Ticket, CreateTicketPayload, GameType, TicketStatus } from '@/types';
import { toDatetimeLocal, fromDatetimeLocal } from '@/lib/utils';

const GAME_TYPES: GameType[] = ['Lotería', 'Rifa', 'Sorteo', 'Boleta', 'Juego ocasional'];
const STATUSES:   TicketStatus[] = ['Pendiente', 'Ganado', 'Perdido'];

interface Props {
  initial?: Ticket;
  onSubmit: (payload: CreateTicketPayload) => Promise<void>;
  onCancel?: () => void;
  loading?: boolean;
}

interface FormState {
  title:      string;
  gameType:   GameType;
  gameDate:   string;
  status:     TicketStatus;
  gameNumber: string;
  amount:     string;
  place:      string;
  notes:      string;
}

const EMPTY: FormState = {
  title:      '',
  gameType:   'Lotería',
  gameDate:   '',
  status:     'Pendiente',
  gameNumber: '',
  amount:     '',
  place:      '',
  notes:      '',
};

interface Errors { [k: string]: string }

export default function TicketForm({ initial, onSubmit, onCancel, loading }: Props) {
  const [form,   setForm]   = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});

  useEffect(() => {
    if (initial) {
      setForm({
        title:      initial.title,
        gameType:   initial.gameType,
        gameDate:   toDatetimeLocal(initial.gameDate),
        status:     initial.status,
        gameNumber: initial.gameNumber ?? '',
        amount:     initial.amount != null ? String(initial.amount) : '',
        place:      initial.place   ?? '',
        notes:      initial.notes   ?? '',
      });
    }
  }, [initial]);

  const set = (field: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm(prev => ({ ...prev, [field]: e.target.value }));

  function validate(): boolean {
    const errs: Errors = {};
    if (!form.title.trim())    errs.title    = 'El nombre del sorteo es requerido';
    if (!form.gameDate)        errs.gameDate = 'La fecha del sorteo es requerida';
    if (!form.gameType)        errs.gameType = 'El tipo de juego es requerido';
    if (!form.status)          errs.status   = 'El estado es requerido';
    if (form.amount && isNaN(Number(form.amount))) errs.amount = 'Ingresa un número válido';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    const payload: CreateTicketPayload = {
      title:    form.title.trim(),
      gameType: form.gameType,
      gameDate: fromDatetimeLocal(form.gameDate),
      status:   form.status,
      ...(form.gameNumber ? { gameNumber: form.gameNumber } : {}),
      ...(form.amount     ? { amount: Number(form.amount) } : {}),
      ...(form.place      ? { place:  form.place }          : {}),
      ...(form.notes      ? { notes:  form.notes }          : {}),
    };

    await onSubmit(payload);
  }

  const field = (name: keyof FormState) => ({
    value:    form[name],
    onChange: set(name),
    className: `input${errors[name] ? ' input-error' : ''}`,
  });

  return (
    <form className="ticket-form" onSubmit={handleSubmit} noValidate>
      {/* Nombre del sorteo */}
      <div className="input-group">
        <label className="input-label">
          <Tag size={12} style={{ display: 'inline', marginRight: 4 }} />
          Nombre del sorteo *
        </label>
        <input
          type="text"
          placeholder="Ej. Lotería de Bogotá"
          {...field('title')}
        />
        {errors.title && <span className="input-hint">{errors.title}</span>}
      </div>

      <div className="form-grid">
        {/* Tipo de juego */}
        <div className="input-group">
          <label className="input-label">Tipo de juego *</label>
          <select {...field('gameType')}>
            {GAME_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
          {errors.gameType && <span className="input-hint">{errors.gameType}</span>}
        </div>

        {/* Estado */}
        <div className="input-group">
          <label className="input-label">
            <Activity size={12} style={{ display: 'inline', marginRight: 4 }} />
            Estado *
          </label>
          <select {...field('status')}>
            {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          {errors.status && <span className="input-hint">{errors.status}</span>}
        </div>

        {/* Fecha */}
        <div className="input-group">
          <label className="input-label">
            <Calendar size={12} style={{ display: 'inline', marginRight: 4 }} />
            Fecha del sorteo *
          </label>
          <input type="datetime-local" {...field('gameDate')} />
          {errors.gameDate && <span className="input-hint">{errors.gameDate}</span>}
        </div>

        {/* Número */}
        <div className="input-group">
          <label className="input-label">
            <Hash size={12} style={{ display: 'inline', marginRight: 4 }} />
            Número jugado
          </label>
          <input type="text" placeholder="Ej. 1234" {...field('gameNumber')} />
        </div>

        {/* Valor */}
        <div className="input-group">
          <label className="input-label">
            <DollarSign size={12} style={{ display: 'inline', marginRight: 4 }} />
            Valor apostado (COP)
          </label>
          <input type="number" placeholder="Ej. 5000" min="0" step="500" {...field('amount')} />
          {errors.amount && <span className="input-hint">{errors.amount}</span>}
        </div>

        {/* Lugar */}
        <div className="input-group">
          <label className="input-label">
            <MapPin size={12} style={{ display: 'inline', marginRight: 4 }} />
            Lugar de compra
          </label>
          <input type="text" placeholder="Ej. Tienda La Esquina" {...field('place')} />
        </div>
      </div>

      {/* Notas */}
      <div className="input-group">
        <label className="input-label">
          <FileText size={12} style={{ display: 'inline', marginRight: 4 }} />
          Notas adicionales
        </label>
        <textarea
          rows={3}
          placeholder="Ej. Premio: moto 125cc, soñé con este número..."
          className={`input${errors.notes ? ' input-error' : ''}`}
          value={form.notes}
          onChange={set('notes')}
          style={{ resize: 'vertical', minHeight: 80 }}
        />
      </div>

      {/* Acciones */}
      <div className="form-actions">
        {onCancel && (
          <button type="button" className="btn btn-secondary" onClick={onCancel} disabled={loading}>
            Cancelar
          </button>
        )}
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? '⟳ Guardando...' : initial ? '💾 Guardar cambios' : '✨ Crear boleta'}
        </button>
      </div>
    </form>
  );
}
