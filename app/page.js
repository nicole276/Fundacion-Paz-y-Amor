import Header from '@/components/Header';
import Reveal from '@/components/Reveal';
import Stats from '@/components/Stats';
import Activities from '@/components/Activities';
import DonateBand from '@/components/DonateBand';
import Trips from '@/components/Trips';
import CareButton from '@/components/CareButton';
import Gallery from '@/components/Gallery';
import VolunteerForm from '@/components/VolunteerForm';
import ContactGrid from '@/components/ContactGrid';
import WhatsAppFab from '@/components/WhatsAppFab';
import AnimatedTitle from '@/components/AnimatedTitle';

export default function Home() {
  const year = new Date().getFullYear();

  return (
    <>
      <Header />

      <main>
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
              <a className="btn" href="#donar">
                <svg viewBox="0 0 24 24" width="18" height="18"><use href="#ic-heart" /></svg>Quiero ayudar
              </a>
              <a className="link" href="#quienes">Conocer la fundación →</a>
            </div>
            <Stats />
          </div>
          <div className="scrollHint" aria-hidden="true"><i /><span>desliza</span></div>
        </section>

        <section id="quienes" className="sec">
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
                <svg viewBox="0 0 24 24" width="30" height="30"><use href="#ic-sun" /></svg>
                <h3>Misión</h3>
                <p>Brindar bienestar, compañía y dignidad a los adultos mayores, y abrir puertas de encuentro con la comunidad a través del turismo y el cuidado en casa.</p>
              </div>
              <div className="missionCard alt">
                <svg viewBox="0 0 24 24" width="30" height="30"><use href="#ic-leaf" /></svg>
                <h3>Visión</h3>
                <p>Ser un referente de cuidado humano para el adulto mayor, sostenible gracias a una comunidad que viaja, dona y cuida junto a nosotros.</p>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="actividades" className="sec alt">
          <div className="wrap">
            <Reveal as="p" className="eyebrow">Actividades de recaudación</Reveal>
            <Reveal as="h2">Cada actividad <em>sostiene el hogar</em></Reveal>
            <Reveal as="p" className="p lim">
              Organizamos eventos durante todo el año para recaudar fondos destinados a la alimentación, la salud y el
              bienestar de nuestros abuelos. Así se ve lo que hacemos:
            </Reveal>
            <Activities />
            <DonateBand />
          </div>
        </section>

        <section id="turismo" className="sec">
          <div className="wrap">
            <Reveal as="p" className="eyebrow">Turismo solidario</Reveal>
            <Reveal as="h2">Viaja con nosotros, <em>a precio justo</em></Reveal>
            <Reveal as="p" className="p lim">
              Abrimos nuestro programa de viajes a cualquier persona: planes con precios accesibles y hospedaje tipo
              casita, pensados para familias y grupos. Parte de lo recaudado apoya directamente a la fundación.
            </Reveal>
            <Trips />
          </div>
        </section>

        <section id="cuidadores" className="sec alt">
          <div className="wrap two rev">
            <Reveal as="div" className="colCard">
              <div className="careCard">
                <svg viewBox="0 0 24 24" width="34" height="34"><use href="#ic-nurse" /></svg>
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
            <Reveal as="svg" viewBox="0 0 64 64" width="50" height="50"><use href="#logo" /></Reveal>
            <Reveal as="h2">Paz, amor y <em>compañía</em>, siempre</Reveal>
            <Reveal as="p" className="p lim">
              Fundación Paz y Amor · hogar geriátrico, turismo solidario y cuidadores en casa.
            </Reveal>
            <ContactGrid />
          </div>
        </section>
      </main>

      <footer id="foot">
        <div className="wrap footWrap">
          <p>© {year} Fundación Paz y Amor. Hecho con cariño para nuestros abuelos.</p>
          <p className="legal">
            Tratamos tus datos conforme a la Ley 1581 de 2012 de Protección de Datos Personales. Esta página
            informativa cumple la Ley 527 de 1999 sobre comercio electrónico y mensajes de datos.
          </p>
        </div>
      </footer>

      <WhatsAppFab />
    </>
  );
}
