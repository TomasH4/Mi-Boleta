'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { useTickets } from '@/hooks/useTickets';
import { useToast } from '@/components/ui/Toast';
import TicketForm from '@/components/boletas/TicketForm';
import type { CreateTicketPayload } from '@/types';

export default function NuevoBoletaPage() {
  const { createTicket } = useTickets();
  const toast  = useToast();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleSubmit(payload: CreateTicketPayload) {
    setLoading(true);
    try {
      const ticket = await createTicket(payload);
      toast.success(`✨ Boleta "${ticket.title}" creada`);
      router.push('/dashboard/boletas');
    } catch (e: unknown) {
      toast.error(e instanceof Error ? e.message : 'Error al crear boleta');
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <div className="section-header" style={{ marginBottom: '1.5rem' }}>
        <div>
          <Link href="/dashboard/boletas" className="btn btn-ghost btn-sm" style={{ marginBottom: '0.5rem', paddingLeft: 0 }}>
            <ArrowLeft size={15} /> Volver
          </Link>
          <h1 className="section-title" style={{ fontSize: '1.5rem' }}>✨ Nueva boleta</h1>
          <p className="section-subtitle">Registra tu participación en un sorteo o lotería</p>
        </div>
      </div>

      <div className="card" style={{ maxWidth: 760, margin: '0 auto' }}>
        <TicketForm onSubmit={handleSubmit} loading={loading} onCancel={() => router.push('/dashboard/boletas')} />
      </div>
    </>
  );
}
