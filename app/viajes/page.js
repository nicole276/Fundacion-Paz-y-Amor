import Header from '@/components/Header';
import Reveal from '@/components/Reveal';
import Trips from '@/components/Trips';
import Footer from '@/components/Footer';
import WhatsAppFab from '@/components/WhatsAppFab';

const description =
  'Turismo solidario de la Fundación Paz y Amor: viajes y casitas a precio accesible para familias y grupos.';

export const metadata = {
  title: 'Viajes · Fundación Paz y Amor',
  description,
  openGraph: {
    title: 'Viajes · Fundación Paz y Amor',
    description,
    type: 'website',
    locale: 'es_CO',
    siteName: 'Fundación Paz y Amor',
  },
  twitter: {
    card: 'summary',
    title: 'Viajes · Fundación Paz y Amor',
    description,
  },
};

export default function Viajes() {
  return (
    <>
      <Header />

      <main id="contenido" tabIndex={-1}>
        <section id="turismo" className="sec" style={{ paddingTop: '140px' }}>
          <div className="wrap">
            <Reveal as="p" className="eyebrow" delay={0}>Turismo solidario</Reveal>
            <Reveal as="h2" delay={70}>Viaja con nosotros, <em>a precio justo</em></Reveal>
            <Reveal as="p" className="p lim" delay={140}>
              Abrimos nuestro programa de viajes a cualquier persona: planes con precios accesibles y hospedaje tipo
              casita, pensados para familias y grupos. Parte de lo recaudado apoya directamente a la fundación.
            </Reveal>
            <Trips />
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppFab />
    </>
  );
}
