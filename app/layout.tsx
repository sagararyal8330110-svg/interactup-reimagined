/**
 * @file app/layout.tsx
 * @description Root Next.js App Router layout for the reimagined InteractUp digital ecosystem.
 * Establishes high-contrast obsidian dark mode, clean typography, and SEO metadata.
 */

import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'InteractUp — National Youth Leadership, Public Speaking & Innovation Ecosystem',
  description:
    'Reimagined digital ecosystem for InteractUp: Multi-stakeholder platform empowering 5,000+ students, 45+ colleges, brands, and international youth summits.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${inter.className} min-h-screen bg-[#09090B] text-white antialiased selection:bg-amber-400 selection:text-zinc-950`}
      >
        {children}
      </body>
    </html>
  );
}