import localFont from 'next/font/local';
import Icons from '@/components/Icons';
import './globals.css';

const fraunces = localFont({
  src: [
    { path: './fonts/fraunces-latin-wght-normal.woff2', weight: '100 900', style: 'normal' },
    { path: './fonts/fraunces-latin-wght-italic.woff2', weight: '100 900', style: 'italic' },
  ],
  variable: '--font-fraunces',
  display: 'swap',
});

const manrope = localFont({
  src: [{ path: './fonts/manrope-latin-wght-normal.woff2', weight: '200 800', style: 'normal' }],
  variable: '--font-manrope',
  display: 'swap',
});

const siteDescription =
  'Fundación Paz y Amor: acompañamos a nuestros abuelos, organizamos actividades para recaudar fondos, ofrecemos viajes a precio accesible y cuidadores en casa.';

export const metadata = {
  title: 'Fundación Paz y Amor',
  description: siteDescription,
  keywords: ['fundación', 'hogar geriátrico', 'adultos mayores', 'voluntariado', 'viajes solidarios', 'cuidadores en casa'],
  icons: {
    icon: [{ url: '/Fundacion-Paz-y-Amor/favicon.ico', type: 'image/x-icon' }],
  },
  openGraph: {
    title: 'Fundación Paz y Amor',
    description: siteDescription,
    type: 'website',
    locale: 'es_CO',
    siteName: 'Fundación Paz y Amor',
  },
  twitter: {
    card: 'summary',
    title: 'Fundación Paz y Amor',
    description: siteDescription,
  },
};

export const viewport = {
  themeColor: '#F6EEE2',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${fraunces.variable} ${manrope.variable}`}>
      <body>
        <a className="skip-link" href="#contenido">Saltar al contenido principal</a>
        <div id="grain" aria-hidden="true" />
        <Icons />
        {children}
      </body>
    </html>
  );
}
