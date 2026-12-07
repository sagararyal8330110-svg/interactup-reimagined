import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'InteractUp — Fearless Public Speaking & Youth Leadership Ecosystem',
  description:
    'Pan-India youth leadership movement across 45+ campus chapters and 5,000+ student builders. Conquer stage fear, build non-transactional circles, and unlock verified career credentials.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="anonymous" />
        <link
          href="https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@400,500,700,800&f[]=satoshi@400,500,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-black selection:text-[#ffe17c]">
        {children}
      </body>
    </html>
  );
}