import Link from 'next/link';
import Header from '@/components/Header';
import Reveal from '@/components/Reveal';
import Stats from '@/components/Stats';
import CareButton from '@/components/CareButton';
import Gallery from '@/components/Gallery';
import VolunteerForm from '@/components/VolunteerForm';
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

        <section id="cuidadores" className="sec alt">
          <div className="wrap two rev">
            <Reveal as="div" className="colCard">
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
              <Reveal as="p" className="eyebrow">Servicio de cuidadores</Reveal>
              <Reveal as="h2">Cuidado profesional, <em>sin salir de casa</em></Reveal>
              <Reveal as="p" className="p">
                Sabemos que no toda familia puede trasladar a su ser querido a un hogar geriátrico. Por eso llevamos
                nuestra experiencia en cuidado del adulto mayor hasta la casa de tu familia, con personal capacitado y
                acompañamiento cercano.
              </Reveal>
              <Reveal as="div" className="row">
                <CareButton />
              </Reveal>
            </div>
          </div>
        </section>

        <section id="galeria" className="sec">
          <div className="wrap">
            <Reveal as="p" className="eyebrow">Galería</Reveal>
            <Reveal as="h2">Momentos que <em>contamos con cariño</em></Reveal>
            <Reveal as="p" className="p lim">
              Estas son ilustraciones de muestra: aquí irán las fotos reales de nuestros abuelos, actividades y viajes.
            </Reveal>
            <Gallery />
          </div>
        </section>

        <section id="voluntariado" className="sec alt">
          <div className="wrap narrow">
            <Reveal as="p" className="eyebrow">Voluntariado</Reveal>
            <Reveal as="h2">Dona tu <em>tiempo y cariño</em></Reveal>
            <Reveal as="p" className="p">
              Cuéntanos cómo quieres ayudar y te contactaremos. Al enviar, se abrirá un mensaje de WhatsApp con tus
              datos listo para enviarnos.
            </Reveal>
            <Reveal as="div">
              <VolunteerForm />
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
