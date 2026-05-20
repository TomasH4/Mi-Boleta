import type { Metadata } from 'next';
import './globals.css';
import { ToastProvider } from '@/components/ui/Toast';

export const metadata: Metadata = {
  title: 'Mi Boleta – Gestiona tus sorteos y rifas',
  description:
    'Registra y administra todas tus boletas, rifas, loterías y sorteos en un solo lugar. Nunca más te preguntes "¿y si sí me lo gané?"',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <ToastProvider>
          {children}
        </ToastProvider>
      </body>
    </html>
  );
}
