import Header from '@/components/Header';
import Reveal from '@/components/Reveal';
import Gallery from '@/components/Gallery';
import Footer from '@/components/Footer';
import WhatsAppFab from '@/components/WhatsAppFab';

const description =
  'Galería de la Fundación Paz y Amor: momentos, actividades y viajes de nuestros abuelos.';

export const metadata = {
  title: 'Galería · Fundación Paz y Amor',
  description,
  openGraph: {
    title: 'Galería · Fundación Paz y Amor',
    description,
    type: 'website',
    locale: 'es_CO',
    siteName: 'Fundación Paz y Amor',
  },
  twitter: {
    card: 'summary',
    title: 'Galería · Fundación Paz y Amor',
    description,
  },
};

export default function Galeria() {
  return (
    <>
      <Header />

      <main id="contenido" tabIndex={-1}>
        <section id="galeria" className="sec" style={{ paddingTop: '140px' }}>
          <div className="wrap">
            <Reveal as="p" className="eyebrow" delay={0}>Galería</Reveal>
            <Reveal as="h2" delay={70}>Momentos que <em>contamos con cariño</em></Reveal>
            <Reveal as="p" className="p lim" delay={140}>
              Estas son ilustraciones de muestra: aquí irán las fotos reales de nuestros abuelos, actividades y viajes.
            </Reveal>
            <Reveal as="div" delay={210}>
              <Gallery />
            </Reveal>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppFab />
    </>
  );
}
