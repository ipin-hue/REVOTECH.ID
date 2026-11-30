import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Revotech ID — Solusi Servis Laptop & Printer',
  description: 'Layanan servis laptop dan printer yang praktis, transparan, dan terpercaya bersama Revotech ID.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body>{children}</body></html>;
}
