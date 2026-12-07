import type { Metadata, Viewport } from 'next';
import { Inter, Plus_Jakarta_Sans, Caveat } from 'next/font/google';
import './globals.css';
import { SeasonalBanner } from '@/components/layout/SeasonalBanner';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { FloatingWhatsApp } from '@/components/layout/FloatingWhatsApp';
import { CookieBanner } from '@/components/layout/CookieBanner';
import { siteConfig } from '@/content/site';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  display: 'swap',
  weight: ['500', '600', '700', '800'],
  variable: '--font-heading',
});

const caveat = Caveat({
  subsets: ['latin'],
  display: 'swap',
  weight: ['500', '700'],
  variable: '--font-hand',
});

export const viewport: Viewport = {
  themeColor: '#0a9cc0',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://www.snowfieldlanguages.com'),
  title: {
    default: 'Snowfield Languages | Aulas Divertidas e Personalizadas de Idiomas',
    template: '%s | Snowfield Languages',
  },
  description: 'Escola de idiomas com aulas divertidas e personalizadas para todas as idades. Presencial em condomínios e empresas em São Bernardo do Campo (SP) e online para todo o Brasil.',
  keywords: [
    'escola de inglês em São Bernardo do Campo',
    'aulas de inglês online',
    'aulas de inglês em condomínio',
    'inglês para empresas',
    'preparatório TOEFL',
    'preparatório Cambridge',
    'preparatório Duolingo English Test',
    'aulas de idiomas personalizadas',
    'escola de idiomas em São Bernardo do Campo',
  ],
  authors: [{ name: 'Snowfield Languages' }],
  creator: 'Snowfield Languages',
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://www.snowfieldlanguages.com',
    siteName: 'Snowfield Languages',
    title: 'Snowfield Languages | aulas divertidas e personalizadas',
    description: 'Aulas online para todo o Brasil e o mundo, e presenciais em condomínios e empresas em São Bernardo do Campo. Aulas para todas as idades.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Snowfield Languages',
    description: 'Aulas divertidas e personalizadas de idiomas para todas as idades.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${plusJakarta.variable} ${caveat.variable}`}>
      <body className="font-sans antialiased min-h-screen flex flex-col bg-secondary-50 text-secondary-900">
        <SeasonalBanner />
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
        <FloatingWhatsApp />
        <CookieBanner />
      </body>
    </html>
  );
}
