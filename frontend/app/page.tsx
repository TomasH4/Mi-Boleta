'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { authStorage } from '@/lib/auth';

export default function RootPage() {
  const router = useRouter();
  useEffect(() => {
    router.replace(authStorage.isLoggedIn() ? '/dashboard' : '/login');
  }, [router]);
  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      color: 'var(--clr-text-2)', fontSize: '1rem',
    }}>
      Cargando...
    </div>
  );
}
