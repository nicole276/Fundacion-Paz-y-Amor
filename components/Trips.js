import Reveal from './Reveal';
import { FUNDACION, waLink } from '@/lib/data';

export default function Trips({ limit }) {
  const items = Number.isInteger(limit) ? FUNDACION.viajes.slice(0, limit) : FUNDACION.viajes;

  return (
    <div className="tripGrid">
      {items.map((v, i) => (
        <Reveal key={v.nombre} className="trip" delay={180 + i * 90}>
          <div
            className="pic"
            aria-hidden="true"
            style={{ background: i % 2 ? 'linear-gradient(135deg,var(--sage),var(--sage2))' : 'linear-gradient(135deg,var(--terra),var(--terra2))' }}
          >
            <svg viewBox="0 0 24 24" focusable="false"><use href={`#${v.icon}`} /></svg>
          </div>
          <div className="body">
            <h3>{v.nombre}</h3>
            <span className="loc">{v.lugar}</span>
            <p>{v.texto}</p>
            <span className="price">{v.precio}</span>
            <a
              className="btn"
              href={waLink(FUNDACION.mensajesWA.viaje(v.nombre))}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Consultar por WhatsApp sobre el viaje ${v.nombre}`}
            >
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><use href="#ic-wa" /></svg>Consultar
            </a>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
