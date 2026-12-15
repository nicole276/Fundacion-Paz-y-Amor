import Header from '@/components/Header';
import Reveal from '@/components/Reveal';
import Activities from '@/components/Activities';
import DonateBand from '@/components/DonateBand';
import Footer from '@/components/Footer';
import WhatsAppFab from '@/components/WhatsAppFab';

const description =
  'Actividades de recaudación de la Fundación Paz y Amor: bazares, bingos y caminatas solidarias para sostener el hogar.';

export const metadata = {
  title: 'Actividades · Fundación Paz y Amor',
  description,
  openGraph: {
    title: 'Actividades · Fundación Paz y Amor',
    description,
    type: 'website',
    locale: 'es_CO',
    siteName: 'Fundación Paz y Amor',
  },
  twitter: {
    card: 'summary',
    title: 'Actividades · Fundación Paz y Amor',
    description,
  },
};

export default function Actividades() {
  return (
    <>
      <Header />

      <main id="contenido" tabIndex={-1}>
        <section id="actividades" className="sec alt" style={{ paddingTop: '140px' }}>
          <div className="wrap">
            <Reveal as="p" className="eyebrow" delay={0}>Actividades de recaudación</Reveal>
            <Reveal as="h2" delay={70}>Cada actividad <em>sostiene el hogar</em></Reveal>
            <Reveal as="p" className="p lim" delay={140}>
              Organizamos eventos durante todo el año para recaudar fondos destinados a la alimentación, la salud y el
              bienestar de nuestros abuelos. Así se ve lo que hacemos:
            </Reveal>
            <Activities />
            <DonateBand />
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppFab />
    </>
  );
}
