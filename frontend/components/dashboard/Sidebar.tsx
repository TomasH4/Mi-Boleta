'use client';
// ============================================================
// components/dashboard/Sidebar.tsx
// ============================================================
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, Ticket, Plus, ShieldCheck, LogOut, X,
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

interface Props {
  open?: boolean;
  onClose?: () => void;
}

export default function Sidebar({ open, onClose }: Props) {
  const pathname  = usePathname();
  const { user, logout, isAdmin } = useAuth();

  const navItems = [
    { href: '/dashboard',              label: 'Dashboard',   icon: LayoutDashboard },
    { href: '/dashboard/boletas',      label: 'Mis boletas', icon: Ticket },
    { href: '/dashboard/boletas/nueva',label: 'Nueva boleta',icon: Plus },
  ];

  const initials = user?.name
    ? user.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
    : '?';

  return (
    <>
      {/* Overlay móvil */}
      {open && (
        <div
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 99 }}
          onClick={onClose}
        />
      )}

      <aside className={`sidebar ${open ? 'open' : ''}`}>
        {/* Header */}
        <div className="sidebar-header">
          <div className="sidebar-logo-icon">🎟</div>
          <span className="sidebar-logo-text">Mi Boleta</span>
          {onClose && (
            <button
              onClick={onClose}
              style={{ marginLeft: 'auto', background: 'none', border: 'none', color: 'var(--clr-text-2)', cursor: 'pointer' }}
            >
              <X size={18} />
            </button>
          )}
        </div>

        {/* Nav */}
        <nav className="sidebar-nav">
          <span className="sidebar-section">General</span>

          {navItems.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={`nav-item ${pathname === href ? 'active' : ''}`}
              onClick={onClose}
            >
              <Icon size={18} />
              {label}
            </Link>
          ))}

          {isAdmin && (
            <>
              <span className="sidebar-section" style={{ marginTop: '0.75rem' }}>Admin</span>
              <Link
                href="/dashboard/admin"
                className={`nav-item ${pathname === '/dashboard/admin' ? 'active' : ''}`}
                onClick={onClose}
              >
                <ShieldCheck size={18} />
                Panel admin
              </Link>
            </>
          )}
        </nav>

        {/* Footer */}
        <div className="sidebar-footer">
          <div className="user-info">
            <div className="user-avatar">{initials}</div>
            <div className="user-details">
              <p className="user-name">{user?.name ?? 'Usuario'}</p>
              <p className="user-role">{user?.role ?? 'user'}</p>
            </div>
          </div>
          <button className="btn btn-ghost btn-full btn-sm" onClick={logout} style={{ gap: '0.5rem' }}>
            <LogOut size={15} />
            Cerrar sesión
          </button>
        </div>
      </aside>
    </>
  );
}
