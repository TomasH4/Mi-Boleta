'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Menu } from 'lucide-react';
import Sidebar from '@/components/dashboard/Sidebar';
import { authStorage } from '@/lib/auth';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router     = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!authStorage.isLoggedIn()) {
      router.replace('/login');
    } else {
      setReady(true);
    }
  }, [router]);

  if (!ready) {
    return (
      <div style={{
        minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: 'var(--clr-text-2)',
      }}>
        Cargando...
      </div>
    );
  }

  return (
    <div className="dashboard-layout">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="main-content">
        {/* Topbar (solo visible en móvil para el hamburger) */}
        <header className="topbar">
          <button
            className="btn btn-ghost btn-sm"
            style={{ display: 'none' }}
            id="sidebar-toggle"
            onClick={() => setSidebarOpen(v => !v)}
            aria-label="Abrir menú"
          >
            <Menu size={20} />
          </button>
          <style>{`
            @media (max-width: 768px) {
              #sidebar-toggle { display: flex !important; }
            }
          `}</style>
          <span className="topbar-title">🎟 Mi Boleta</span>
          <div />
        </header>

        <main className="page-content">
          {children}
        </main>
      </div>
    </div>
  );
}
