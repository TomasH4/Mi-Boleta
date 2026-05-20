'use client';
// ============================================================
// components/boletas/TicketFilters.tsx
// ============================================================
import { Search, X } from 'lucide-react';
import type { TicketFilters, GameType, TicketStatus } from '@/types';

const GAME_TYPES: GameType[] = ['Lotería', 'Rifa', 'Sorteo', 'Boleta', 'Juego ocasional'];
const STATUSES:   TicketStatus[] = ['Pendiente', 'Ganado', 'Perdido'];

interface Props {
  filters: TicketFilters;
  onChange: (f: TicketFilters) => void;
}

export default function TicketFiltersBar({ filters, onChange }: Props) {
  const set = <K extends keyof TicketFilters>(key: K, value: TicketFilters[K]) =>
    onChange({ ...filters, [key]: value, page: 1 });

  const clear = () => onChange({ page: 1, pageSize: filters.pageSize });

  const hasFilters = filters.q || filters.status || filters.gameType;

  return (
    <div className="filters-bar">
      {/* Búsqueda */}
      <div className="search-input-wrap">
        <Search size={15} className="search-icon" />
        <input
          id="filter-search"
          className="input"
          type="text"
          placeholder="Buscar por nombre o número..."
          value={filters.q ?? ''}
          onChange={e => set('q', e.target.value || undefined)}
        />
      </div>

      {/* Estado */}
      <div className="filter-group">
        <label className="filter-label" htmlFor="filter-status">Estado</label>
        <select
          id="filter-status"
          className="input"
          value={filters.status ?? ''}
          onChange={e => set('status', (e.target.value as TicketStatus) || undefined)}
        >
          <option value="">Todos</option>
          {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      {/* Tipo */}
      <div className="filter-group">
        <label className="filter-label" htmlFor="filter-type">Tipo</label>
        <select
          id="filter-type"
          className="input"
          value={filters.gameType ?? ''}
          onChange={e => set('gameType', (e.target.value as GameType) || undefined)}
        >
          <option value="">Todos</option>
          {GAME_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>

      {hasFilters && (
        <button className="btn btn-ghost btn-sm" onClick={clear} title="Limpiar filtros">
          <X size={14} /> Limpiar
        </button>
      )}
    </div>
  );
}
