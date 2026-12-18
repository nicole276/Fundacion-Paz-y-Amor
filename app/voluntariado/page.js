import Header from '@/components/Header';
import Reveal from '@/components/Reveal';
import VolunteerForm from '@/components/VolunteerForm';
import Footer from '@/components/Footer';
import WhatsAppFab from '@/components/WhatsAppFab';

const description =
  'Sé voluntario de la Fundación Paz y Amor: dona tu tiempo y cariño a nuestros adultos mayores. Cuéntanos cómo quieres ayudar.';

export const metadata = {
  title: 'Voluntariado · Fundación Paz y Amor',
  description,
  openGraph: {
    title: 'Voluntariado · Fundación Paz y Amor',
    description,
    type: 'website',
    locale: 'es_CO',
    siteName: 'Fundación Paz y Amor',
  },
  twitter: {
    card: 'summary',
    title: 'Voluntariado · Fundación Paz y Amor',
    description,
  },
};

export default function Voluntariado() {
  return (
    <>
      <Header />

      <main id="contenido" tabIndex={-1}>
        <section id="voluntariado" className="sec alt" style={{ paddingTop: '140px' }}>
          <div className="wrap narrow">
            <Reveal as="p" className="eyebrow" delay={0}>Voluntariado</Reveal>
            <Reveal as="h2" delay={70}>Dona tu <em>tiempo y cariño</em></Reveal>
            <Reveal as="p" className="p" delay={140}>
              Cuéntanos cómo quieres ayudar y te contactaremos. Al enviar, se abrirá un mensaje de WhatsApp con tus
              datos listo para enviarnos.
            </Reveal>
            <Reveal as="div" delay={210}>
              <VolunteerForm />
            </Reveal>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppFab />
    </>
  );
}
