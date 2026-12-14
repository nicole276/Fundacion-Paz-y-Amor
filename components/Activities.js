import Reveal from './Reveal';
import { FUNDACION } from '@/lib/data';

export default function Activities() {
  return (
    <div className="cards3">
      {FUNDACION.actividades.map((a) => (
        <Reveal key={a.nombre} className="card">
          <div className="ic"><svg viewBox="0 0 24 24" width="26" height="26"><use href={`#${a.icon}`} /></svg></div>
          <span className="meta">{a.fecha}</span>
          <h3>{a.nombre}</h3>
          <p>{a.texto}</p>
        </Reveal>
      ))}
    </div>
  );
}
