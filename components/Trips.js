import Reveal from './Reveal';
import { FUNDACION, waLink } from '@/lib/data';

export default function Trips() {
  return (
    <div className="tripGrid">
      {FUNDACION.viajes.map((v, i) => (
        <Reveal key={v.nombre} className="trip">
          <div
            className="pic"
            style={{ background: i % 2 ? 'linear-gradient(135deg,var(--sage),var(--sage2))' : 'linear-gradient(135deg,var(--terra),var(--terra2))' }}
          >
            <svg viewBox="0 0 24 24"><use href={`#${v.icon}`} /></svg>
          </div>
          <div className="body">
            <h3>{v.nombre}</h3>
            <span className="loc">{v.lugar}</span>
            <p>{v.texto}</p>
            <span className="price">{v.precio}</span>
            <a className="btn" href={waLink(FUNDACION.mensajesWA.viaje(v.nombre))} target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" width="16" height="16"><use href="#ic-wa" /></svg>Consultar
            </a>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
