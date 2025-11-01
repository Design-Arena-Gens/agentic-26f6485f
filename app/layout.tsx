import './globals.css';
import type { Metadata } from 'next';
import { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Portfolio | Your Name',
  description: 'Creative developer portfolio with 3D design.',
  metadataBase: new URL('https://agentic-26f6485f.vercel.app'),
  openGraph: {
    title: 'Portfolio | Your Name',
    description: 'Creative developer portfolio with 3D design.',
    url: 'https://agentic-26f6485f.vercel.app',
    siteName: 'Portfolio',
    locale: 'en_US',
    type: 'website'
  }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
