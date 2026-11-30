import type { Metadata } from 'next';
import { AppShell } from '../../components/app-shell';

export const metadata: Metadata = {
  title: 'Dashboard | Acadly',
  description: 'Acadly dashboard - manage your school academic data.',
};

export default function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <AppShell>{children}</AppShell>;
}
