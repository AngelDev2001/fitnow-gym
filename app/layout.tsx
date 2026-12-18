import type {Metadata} from 'next';
import {Geist_Mono, Inter, Plus_Jakarta_Sans} from 'next/font/google';
import './globals.css';
import {Header} from '@/components/layout/header';
import {Footer} from '@/components/layout/footer';
import {Toaster} from '@/components/ui/sonner';
import {MobileStickyBar} from "@/components/layout/mobile-sticky-bar";

const inter = Inter({
  variable: '--font-sans',
  subsets: ['latin'],
  weight: ['400', '500', '600'],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: '--font-display',
  subsets: ['latin'],
  weight: ['600', '700', '800'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: {
    default: 'FITNOW GYM | Gimnasio en San Juan de Miraflores, Lima',
    template: '%s | FITNOW GYM',
  },
  description:
    'Entrena en nuestras 3 sedes en San Juan de Miraflores, Lima (Canevaro, Av. y Pasaje). Musculación, peso libre, máquinas biomecánicas y asesoría en sala. Planes mensuales desde S/ 69.',
  keywords: [
    'gimnasio en San Juan de Miraflores',
    'gym SJM Lima',
    'FITNOW GYM',
    'gimnasio Canevaro SJM',
    'musculación y peso libre Lima',
    'planes de gimnasio en soles',
    'entrenamiento físico SJM',
    'matrícula gimnasio San Juan de Miraflores',
  ],
  authors: [{ name: 'FITNOW GYM' }],
  creator: 'Killa Digital',
  publisher: 'FITNOW GYM',
  icons: {
    icon: [
      { url: '/favicon.png' },
      { url: '/favicon.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: '/icons/apple-touch-icon.png',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'es_PE',
    siteName: 'FITNOW GYM',
    title: 'FITNOW GYM | Fuerza Real, Disciplina Diaria y 3 Sedes en SJM',
    description:
      'Sala de musculación completa, asesoría de entrenadores en sala y horarios desde las 5:30 a. m. en Canevaro, Av. y Pasaje. Planes mensuales desde S/ 69.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FITNOW GYM | Gimnasio en San Juan de Miraflores, Lima',
    description:
      '3 sedes en San Juan de Miraflores (Canevaro, Av. y Pasaje). Horarios desde las 5:30 a. m. y planes mensuales desde S/ 69.',
  },
  category: 'sports',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${plusJakartaSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <Toaster />
        <Header/>
        <main className="flex-1">{children}</main>
      <Footer/>
        <MobileStickyBar/>
      </body>
    </html>
  );
}
