import Header from '@/components/Header';
import Reveal from '@/components/Reveal';
import Footer from '@/components/Footer';
import WhatsAppFab from '@/components/WhatsAppFab';

const description =
  'Conoce la Fundación Paz y Amor: un hogar geriátrico donde la vejez se vive acompañada, con dignidad y alegría.';

export const metadata = {
  title: 'Quiénes somos · Fundación Paz y Amor',
  description,
  openGraph: {
    title: 'Quiénes somos · Fundación Paz y Amor',
    description,
    type: 'website',
    locale: 'es_CO',
    siteName: 'Fundación Paz y Amor',
  },
};

export default function QuienesSomos() {
  return (
    <>
      <Header />

      <main id="contenido" tabIndex={-1}>
        <section id="quienes" className="sec" style={{ paddingTop: '140px' }}>
          <div className="wrap two">
            <div className="colText">
              <Reveal as="p" className="eyebrow">Quiénes somos</Reveal>
              <Reveal as="h2">Un hogar donde <em>se sigue viviendo</em></Reveal>
              <Reveal as="p" className="p">
                La Fundación Paz y Amor nació para que la vejez se viva acompañada, con dignidad y alegría. Cuidamos a
                nuestros abuelos día a día en nuestro hogar geriátrico, y sostenemos esa labor con actividades de
                recaudación, un programa de viajes abierto a todo público y un servicio de cuidadores en casa.
              </Reveal>
              <Reveal as="ul" className="checklist">
                <li>Atención y compañía permanente a los adultos mayores del hogar</li>
                <li>Actividades, bazares y eventos para recaudar fondos</li>
                <li>Viajes a precio accesible, abiertos a cualquier persona</li>
                <li>Cuidadores capacitados para atención en el hogar de tu familia</li>
              </Reveal>
            </div>
            <Reveal as="div" className="colCard">
              <div className="missionCard">
                <svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true" focusable="false"><use href="#ic-sun" /></svg>
                <h3>Misión</h3>
                <p>Brindar bienestar, compañía y dignidad a los adultos mayores, y abrir puertas de encuentro con la comunidad a través del turismo y el cuidado en casa.</p>
              </div>
              <div className="missionCard alt">
                <svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true" focusable="false"><use href="#ic-leaf" /></svg>
                <h3>Visión</h3>
                <p>Ser un referente de cuidado humano para el adulto mayor, sostenible gracias a una comunidad que viaja, dona y cuida junto a nosotros.</p>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppFab />
    </>
  );
}
