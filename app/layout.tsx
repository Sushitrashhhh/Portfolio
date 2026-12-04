import type { Metadata } from 'next';
import { Anton, Courier_Prime, Hanken_Grotesk } from 'next/font/google';
import './globals.css';

const display = Anton({ subsets: ['latin'], weight: '400', variable: '--nf-display', display: 'swap' });
const mono = Courier_Prime({
  subsets: ['latin'],
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  variable: '--nf-mono',
  display: 'swap',
});
const body = Hanken_Grotesk({ subsets: ['latin'], variable: '--nf-body', display: 'swap' });

export const metadata: Metadata = {
  title: 'Priyankar Majumdar — AI/ML Engineer',
  description: 'Technical dossier of Priyankar Majumdar, AI/ML Engineer and Full-Stack Builder.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${mono.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
