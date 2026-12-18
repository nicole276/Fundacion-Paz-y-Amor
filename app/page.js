import Link from 'next/link';
import Header from '@/components/Header';
import Reveal from '@/components/Reveal';
import Stats from '@/components/Stats';
import Gallery from '@/components/Gallery';
import Trips from '@/components/Trips';
import ContactGrid from '@/components/ContactGrid';
import WhatsAppFab from '@/components/WhatsAppFab';
import AnimatedTitle from '@/components/AnimatedTitle';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Header />

      <main id="contenido" tabIndex={-1}>
        <section id="inicio" className="hero">
          <div className="heroBg" aria-hidden="true">
            <div className="blob b1" /><div className="blob b2" /><div className="blob b3" />
          </div>
          <div className="wrap heroWrap">
            <p className="eyebrow rv in">Un hogar, una familia</p>
            <AnimatedTitle />
            <p className="lead rv in">
              Somos un hogar geriátrico que cuida, acompaña y celebra la vida de nuestros adultos mayores todos los días.
              Con tu ayuda, cada actividad y cada viaje suma para sostener su bienestar.
            </p>
            <div className="row rv in">
              <Link className="btn" href="/actividades#donar">
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><use href="#ic-heart" /></svg>Quiero ayudar
              </Link>
              <Link className="link" href="/quienes-somos">Conocer la fundación →</Link>
            </div>
            <Stats />
          </div>
          <div className="scrollHint" aria-hidden="true"><i /><span>desliza</span></div>
        </section>

        <section id="galeria" className="sec">
          <div className="wrap">
            <Reveal as="p" className="eyebrow" delay={0}>Galería</Reveal>
            <Reveal as="h2" delay={70}>Momentos que <em>contamos con cariño</em></Reveal>
            <Reveal as="p" className="p lim" delay={140}>
              Un vistazo a la vida diaria de nuestro hogar: celebraciones, actividades y encuentros con la comunidad.
            </Reveal>
            <Reveal as="div" delay={210}>
              <Gallery limit={6} />
            </Reveal>
            <Reveal as="div" className="row" delay={280}>
              <Link className="btn" href="/galeria">
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><use href="#ic-heart" /></svg>
                Ver galería completa
              </Link>
            </Reveal>
          </div>
        </section>

        <section id="viajes" className="sec alt">
          <div className="wrap">
            <Reveal as="p" className="eyebrow" delay={0}>Turismo solidario</Reveal>
            <Reveal as="h2" delay={70}>Viaja con nosotros, <em>a precio justo</em></Reveal>
            <Reveal as="p" className="p lim" delay={140}>
              Planes con precios accesibles y hospedaje tipo casita, pensados para familias y grupos. Parte de lo
              recaudado apoya directamente a la fundación.
            </Reveal>
            <Reveal as="div" delay={210}>
              <Trips limit={6} />
            </Reveal>
            <Reveal as="div" className="row" delay={420}>
              <Link className="btn" href="/viajes">
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><use href="#ic-leaf" /></svg>
                Ver todos los viajes
              </Link>
            </Reveal>
          </div>
        </section>

        <section id="contacto" className="sec cierre">
          <div className="wrap center">
            <Reveal as="svg" viewBox="0 0 64 64" width="50" height="50" aria-hidden="true" focusable="false"><use href="#logo" /></Reveal>
            <Reveal as="h2">Paz, amor y <em>compañía</em>, siempre</Reveal>
            <Reveal as="p" className="p lim">
              Fundación Paz y Amor · hogar geriátrico, turismo solidario y cuidadores en casa.
            </Reveal>
            <ContactGrid />
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppFab />
    </>
  );
}
