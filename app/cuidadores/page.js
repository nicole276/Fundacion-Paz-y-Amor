import Header from '@/components/Header';
import Reveal from '@/components/Reveal';
import CareButton from '@/components/CareButton';
import Footer from '@/components/Footer';
import WhatsAppFab from '@/components/WhatsAppFab';

const description =
  'Cuidadores en casa para el adulto mayor: personal capacitado en acompañamiento, higiene, medicación y estimulación, en la comodidad de tu hogar.';

export const metadata = {
  title: 'Cuidadores · Fundación Paz y Amor',
  description,
  openGraph: {
    title: 'Cuidadores · Fundación Paz y Amor',
    description,
    type: 'website',
    locale: 'es_CO',
    siteName: 'Fundación Paz y Amor',
  },
  twitter: {
    card: 'summary',
    title: 'Cuidadores · Fundación Paz y Amor',
    description,
  },
};

export default function Cuidadores() {
  return (
    <>
      <Header />

      <main id="contenido" tabIndex={-1}>
        <section id="cuidadores" className="sec alt" style={{ paddingTop: '140px' }}>
          <div className="wrap two rev">
            <Reveal as="div" className="colCard" delay={0}>
              <div className="careCard">
                <svg viewBox="0 0 24 24" width="34" height="34" aria-hidden="true" focusable="false"><use href="#ic-nurse" /></svg>
                <h3>Cuidadores en casa</h3>
                <p>
                  Personal capacitado en atención al adulto mayor, acompañamiento, higiene, administración de
                  medicamentos y actividades de estimulación, en la comodidad del hogar de tu familia.
                </p>
                <ul>
                  <li>Visitas por horas o acompañamiento 24 horas</li>
                  <li>Personal con formación en cuidado del adulto mayor</li>
                  <li>Seguimiento y comunicación constante con la familia</li>
                </ul>
              </div>
            </Reveal>
            <div className="colText">
              <Reveal as="p" className="eyebrow" delay={70}>Servicio de cuidadores</Reveal>
              <Reveal as="h2" delay={140}>Cuidado profesional, <em>sin salir de casa</em></Reveal>
              <Reveal as="p" className="p" delay={210}>
                Sabemos que no toda familia puede trasladar a su ser querido a un hogar geriátrico. Por eso llevamos
                nuestra experiencia en cuidado del adulto mayor hasta la casa de tu familia, con personal capacitado y
                acompañamiento cercano.
              </Reveal>
              <Reveal as="div" className="row" delay={280}>
                <CareButton />
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppFab />
    </>
  );
}
