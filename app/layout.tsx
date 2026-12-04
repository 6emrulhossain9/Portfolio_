import type { Metadata } from 'next';
import {
  Antonio,
  IBM_Plex_Mono,
  Lora,
  UnifrakturMaguntia,
} from 'next/font/google';
import { PaperTransitionProvider } from '@/components/PaperTransitionContext';
import { BroadsheetHeader } from '@/components/BroadsheetHeader';
import { SiteFooter } from '@/components/SiteFooter';
import './globals.css';

const antonio = Antonio({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-antonio',
  display: 'swap',
});

const lora = Lora({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-lora',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
});

const unifraktur = UnifrakturMaguntia({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-blackletter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Md. Emrul Hossain — The Paper Portfolio',
  description:
    'The Paper Portfolio of Md. Emrul Hossain: web projects, unified resume, cybersecurity practice, and documentary photography.',
  openGraph: {
    title: 'Md. Emrul Hossain — The Paper Portfolio',
    description:
      'The Paper Portfolio of Md. Emrul Hossain: web projects, unified resume, cybersecurity practice, and documentary photography.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Md. Emrul Hossain — The Paper Portfolio',
    description:
      'The Paper Portfolio of Md. Emrul Hossain: web projects, unified resume, cybersecurity practice, and documentary photography.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${antonio.variable} ${lora.variable} ${ibmPlexMono.variable} ${unifraktur.variable}`}
    >
      <body
        suppressHydrationWarning
        className="paper-grain min-h-screen bg-paper text-ink antialiased selection:bg-ink selection:text-paper"
      >
        <PaperTransitionProvider>
          <BroadsheetHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </PaperTransitionProvider>
      </body>
    </html>
  );
}
