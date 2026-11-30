import type { Metadata } from 'next';
import '../globals.css';

export const metadata: Metadata = {
  title: 'Acadly — Simplifying Academic Management.',
  description:
    'The modern school marks and report cards management system. Manage academic years, classes, students, subjects, marks, and generate professional report cards.',
};

export default function LandingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
