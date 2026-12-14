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

export const metadata = {
  title: 'Fundación Paz y Amor',
  description:
    'Fundación Paz y Amor: acompañamos a nuestros abuelos, organizamos actividades para recaudar fondos, ofrecemos viajes a precio accesible y cuidadores en casa.',
};

export const viewport = {
  themeColor: '#F6EEE2',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${fraunces.variable} ${manrope.variable}`}>
      <body>
        <div id="grain" aria-hidden="true" />
        <Icons />
        {children}
      </body>
    </html>
  );
}
