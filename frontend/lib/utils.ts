// ============================================================
// lib/utils.ts – Formatters y utilidades
// ============================================================

/** Formatea una fecha ISO a formato legible en español */
export function formatDate(iso: string | null | undefined): string {
  if (!iso) return '—';
  const d = new Date(iso);
  return d.toLocaleDateString('es-CO', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

/** Formatea monto como moneda colombiana */
export function formatAmount(amount: number | null | undefined): string {
  if (amount == null) return '—';
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
  }).format(amount);
}

/** Retorna cuántos días faltan para una fecha */
export function daysUntil(iso: string): number {
  const now  = new Date();
  const date = new Date(iso);
  const diff = date.getTime() - now.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

/** Clasifica si una fecha ya pasó */
export function isPast(iso: string): boolean {
  return new Date(iso) < new Date();
}

/** Une clases CSS condicionalmente */
export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}

/** Trunca texto largo */
export function truncate(str: string, n: number): string {
  return str.length > n ? str.slice(0, n) + '…' : str;
}

/** Convierte un string ISO a formato de input datetime-local */
export function toDatetimeLocal(iso: string): string {
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

/** Convierte un valor datetime-local a ISO */
export function fromDatetimeLocal(value: string): string {
  return new Date(value).toISOString();
}
