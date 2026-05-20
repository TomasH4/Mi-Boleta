'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Ticket, Trophy, Clock, XCircle, Plus, Calendar,
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useTickets } from '@/hooks/useTickets';
import { formatDate, daysUntil, isPast } from '@/lib/utils';
import type { Ticket as TicketType } from '@/types';

export default function DashboardPage() {
  const { user }    = useAuth();
  const { tickets, fetchTickets, loading } = useTickets();
  const [upcoming, setUpcoming] = useState<TicketType[]>([]);

  useEffect(() => {
    fetchTickets({ pageSize: 100 });
  }, [fetchTickets]);

  useEffect(() => {
    const sorted = tickets
      .filter(t => t.status === 'Pendiente' && !isPast(t.gameDate))
      .sort((a, b) => new Date(a.gameDate).getTime() - new Date(b.gameDate).getTime())
      .slice(0, 5);
    setUpcoming(sorted);
  }, [tickets]);

  const total    = tickets.length;
  const pending  = tickets.filter(t => t.status === 'Pendiente').length;
  const won      = tickets.filter(t => t.status === 'Ganado').length;
  const lost     = tickets.filter(t => t.status === 'Perdido').length;
  const recent   = [...tickets]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 4);

  const STATUS_CLASS: Record<string, string> = {
    Pendiente: 'badge-pending', Ganado: 'badge-won', Perdido: 'badge-lost',
  };

  return (
    <>
      {/* Saludo */}
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.3rem' }}>
          ¡Hola, {user?.name?.split(' ')[0] ?? 'usuario'}! 👋
        </h1>
        <p style={{ color: 'var(--clr-text-2)', fontSize: '0.95rem' }}>
          Aquí está el resumen de tus boletas y sorteos.
        </p>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        <div className="stat-card primary">
          <div className="stat-icon primary"><Ticket size={20} /></div>
          <div className="stat-value">{loading ? '—' : total}</div>
          <div className="stat-label">Total registradas</div>
        </div>
        <div className="stat-card gold">
          <div className="stat-icon gold"><Clock size={20} /></div>
          <div className="stat-value">{loading ? '—' : pending}</div>
          <div className="stat-label">Pendientes</div>
        </div>
        <div className="stat-card green">
          <div className="stat-icon green"><Trophy size={20} /></div>
          <div className="stat-value">{loading ? '—' : won}</div>
          <div className="stat-label">Ganadas 🏆</div>
        </div>
        <div className="stat-card red">
          <div className="stat-icon red"><XCircle size={20} /></div>
          <div className="stat-value">{loading ? '—' : lost}</div>
          <div className="stat-label">Perdidas</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.5rem' }}>
        {/* Próximos sorteos */}
        <div>
          <div className="section-header">
            <div>
              <h2 className="section-title">📅 Próximos sorteos</h2>
              <p className="section-subtitle">Boletas pendientes ordenadas por fecha</p>
            </div>
          </div>

          {loading ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {[1,2,3].map(i => (
                <div key={i} className="skeleton" style={{ height: 72, borderRadius: 12 }} />
              ))}
            </div>
          ) : upcoming.length === 0 ? (
            <div className="empty-state" style={{ padding: '2rem' }}>
              <Calendar size={40} style={{ opacity: 0.3, marginBottom: '0.75rem' }} />
              <p className="empty-title">Sin sorteos próximos</p>
              <p className="empty-desc">Registra una boleta con estado Pendiente</p>
              <Link href="/dashboard/boletas/nueva" className="btn btn-primary btn-sm">
                <Plus size={14} /> Nueva boleta
              </Link>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {upcoming.map(t => {
                const days = daysUntil(t.gameDate);
                return (
                  <div key={t.id} className="upcoming-card">
                    <div className="upcoming-days">
                      <span className="upcoming-days-num">{days}</span>
                      <span className="upcoming-days-label">{days === 1 ? 'día' : 'días'}</span>
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--clr-text)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {t.title}
                      </p>
                      <p style={{ fontSize: '0.78rem', color: 'var(--clr-text-2)', marginTop: '0.1rem' }}>
                        {formatDate(t.gameDate)} · {t.gameType}
                      </p>
                    </div>
                    {t.gameNumber && (
                      <span className="badge-type">#{t.gameNumber}</span>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Historial reciente */}
        <div>
          <div className="section-header">
            <div>
              <h2 className="section-title">🕒 Registradas recientemente</h2>
              <p className="section-subtitle">Últimas 4 boletas añadidas</p>
            </div>
            <Link href="/dashboard/boletas" className="btn btn-secondary btn-sm">Ver todas</Link>
          </div>

          {loading ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {[1,2,3,4].map(i => (
                <div key={i} className="skeleton" style={{ height: 60, borderRadius: 12 }} />
              ))}
            </div>
          ) : recent.length === 0 ? (
            <div className="empty-state" style={{ padding: '2rem' }}>
              <Ticket size={40} style={{ opacity: 0.3, marginBottom: '0.75rem' }} />
              <p className="empty-title">Aún no hay boletas</p>
              <Link href="/dashboard/boletas/nueva" className="btn btn-primary btn-sm">
                <Plus size={14} /> Registrar primera boleta
              </Link>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {recent.map(t => (
                <Link key={t.id} href={`/dashboard/boletas/${t.id}`} style={{ textDecoration: 'none' }}>
                  <div className="upcoming-card" style={{ cursor: 'pointer' }}>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--clr-text)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {t.title}
                      </p>
                      <p style={{ fontSize: '0.78rem', color: 'var(--clr-text-2)', marginTop: '0.1rem' }}>
                        {t.gameType} · {formatDate(t.gameDate)}
                      </p>
                    </div>
                    <span className={`badge ${STATUS_CLASS[t.status]}`} style={{ fontSize: '0.7rem' }}>
                      {t.status}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* CTA si no hay boletas */}
      {!loading && total === 0 && (
        <div style={{
          marginTop: '2rem',
          background: 'linear-gradient(135deg, rgba(124,92,252,0.12), rgba(245,200,66,0.08))',
          border: '1px solid var(--clr-primary-glo)',
          borderRadius: 'var(--radius-xl)',
          padding: '2.5rem',
          textAlign: 'center',
        }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎰</div>
          <h2 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '0.5rem' }}>
            ¿Y si sí me lo gané?
          </h2>
          <p style={{ color: 'var(--clr-text-2)', maxWidth: 400, margin: '0 auto 1.5rem' }}>
            Empieza registrando tu primera boleta, rifa o lotería para nunca olvidar si ganaste.
          </p>
          <Link href="/dashboard/boletas/nueva" className="btn btn-primary btn-lg">
            <Plus size={18} /> Registrar primera boleta
          </Link>
        </div>
      )}
    </>
  );
}
