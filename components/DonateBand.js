'use client';
import Reveal from './Reveal';
import { FUNDACION, waLink } from '@/lib/data';

export default function DonateBand() {
  const { whatsapp, banco } = FUNDACION.contacto;

  const showBank = () => alert(banco);

  return (
    <Reveal as="div" className="donateBand" id="donar" delay={480}>
      <div className="donateText">
        <h3>¿Quieres donar hoy?</h3>
        <p>Cada aporte, grande o pequeño, se convierte en comida, medicinas y acompañamiento para nuestros abuelos.</p>
      </div>
      <div className="donateActions">
        {whatsapp && (
          <a
            href={waLink(FUNDACION.mensajesWA.donar)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Donar por WhatsApp a la Fundación Paz y Amor"
          >
            <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" focusable="false"><use href="#ic-wa" /></svg>Donar por WhatsApp
          </a>
        )}
        {banco && (
          <a
            className="ghost"
            href="#"
            onClick={(e) => { e.preventDefault(); showBank(); }}
            aria-label="Ver cuenta bancaria de la Fundación Paz y Amor"
          >
            <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" focusable="false"><use href="#ic-gift" /></svg>Ver cuenta bancaria
          </a>
        )}
        {!whatsapp && !banco && <span>Pronto más formas de donar</span>}
      </div>
    </Reveal>
  );
}
