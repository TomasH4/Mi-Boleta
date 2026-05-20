'use client';
import Link from 'next/link';
import { useState, FormEvent } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/components/ui/Toast';
import { Eye, EyeOff, UserPlus } from 'lucide-react';

export default function RegisterPage() {
  const { register } = useAuth();
  const toast = useToast();

  const [name,     setName]     = useState('');
  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');
  const [showPw,   setShowPw]   = useState(false);
  const [loading,  setLoading]  = useState(false);
  const [errors,   setErrors]   = useState<{ name?: string; email?: string; password?: string }>({});

  function validate() {
    const errs: typeof errors = {};
    if (!name.trim() || name.trim().length < 2) errs.name = 'El nombre debe tener al menos 2 caracteres';
    if (!email)    errs.email    = 'El email es requerido';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = 'Email no válido';
    if (!password || password.length < 8) errs.password = 'La contraseña debe tener al menos 8 caracteres';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await register({ name: name.trim(), email, password });
      toast.success('¡Cuenta creada! Redirigiendo...');
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Error al registrarse');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-layout">
      <div className="auth-card">
        <div className="auth-logo">
          <div className="auth-logo-icon">🎟</div>
          <span className="auth-logo-text">Mi Boleta</span>
        </div>

        <h1 className="auth-title">Crear cuenta</h1>
        <p className="auth-subtitle">Empieza a registrar tus boletas y sorteos 🎰</p>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          {/* Nombre */}
          <div className="input-group">
            <label className="input-label" htmlFor="reg-name">Nombre completo</label>
            <input
              id="reg-name"
              type="text"
              placeholder="Juan Pérez"
              className={`input${errors.name ? ' input-error' : ''}`}
              value={name}
              onChange={e => setName(e.target.value)}
              autoComplete="name"
            />
            {errors.name && <span className="input-hint">{errors.name}</span>}
          </div>

          {/* Email */}
          <div className="input-group">
            <label className="input-label" htmlFor="reg-email">Email</label>
            <input
              id="reg-email"
              type="email"
              placeholder="tu@email.com"
              className={`input${errors.email ? ' input-error' : ''}`}
              value={email}
              onChange={e => setEmail(e.target.value)}
              autoComplete="email"
            />
            {errors.email && <span className="input-hint">{errors.email}</span>}
          </div>

          {/* Contraseña */}
          <div className="input-group">
            <label className="input-label" htmlFor="reg-password">Contraseña</label>
            <div style={{ position: 'relative' }}>
              <input
                id="reg-password"
                type={showPw ? 'text' : 'password'}
                placeholder="Mínimo 8 caracteres"
                className={`input${errors.password ? ' input-error' : ''}`}
                value={password}
                onChange={e => setPassword(e.target.value)}
                autoComplete="new-password"
                style={{ paddingRight: '2.75rem' }}
              />
              <button
                type="button"
                onClick={() => setShowPw(v => !v)}
                style={{
                  position: 'absolute', right: '0.85rem', top: '50%', transform: 'translateY(-50%)',
                  background: 'none', border: 'none', color: 'var(--clr-text-2)', cursor: 'pointer', padding: 0,
                }}
              >
                {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {errors.password && <span className="input-hint">{errors.password}</span>}
          </div>

          <button
            id="btn-register"
            type="submit"
            className="btn btn-primary btn-lg btn-full"
            disabled={loading}
          >
            {loading ? '⟳ Creando cuenta...' : <><UserPlus size={17} /> Crear cuenta</>}
          </button>
        </form>

        <div className="auth-switch">
          ¿Ya tienes cuenta?{' '}
          <Link href="/login">Inicia sesión</Link>
        </div>
      </div>
    </div>
  );
}
