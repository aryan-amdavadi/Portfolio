import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Shell } from '@/components/layout/Shell';

export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' };

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://aryanamdavadi.com'),
  title: {
    default: 'Aryan Amdavadi — Software & Systems Engineer',
    template: '%s | Aryan Amdavadi'
  },
  description: 'I build software around real-world problems. Full-stack engineer moving toward AI engineering.',
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-32x32.png', type: 'image/png', sizes: '32x32' },
      { url: '/favicon-16x16.png', type: 'image/png', sizes: '16x16' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  openGraph: {
    title: 'Aryan Amdavadi — Software & Systems Engineer',
    description: 'I build software around real-world problems. Full-stack engineer moving toward AI engineering.',
    url: '/',
    siteName: 'Aryan Amdavadi Portfolio',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aryan Amdavadi — Software & Systems Engineer',
    description: 'Full-stack engineer moving toward AI engineering.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: '/',
  },
};




export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `try{var t=localStorage.getItem('theme-preference');document.documentElement.dataset.theme=t==='light'||t==='dark'?t:matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}catch{}` }} />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&family=Playfair+Display:ital,wght@0,400;0,600;1,400&display=swap" />
      </head>
      <body>
        <div style={{ position: 'fixed', inset: 0, zIndex: -20, backgroundColor: 'var(--bg-base)' }} />
        <Shell>
          {children}
        </Shell>
      </body>
    </html>
  );
}
