import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Team كُن',
  description: 'منصة احترافية لإدارة المشاريع',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}