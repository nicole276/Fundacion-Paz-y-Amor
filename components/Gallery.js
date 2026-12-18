import Reveal from './Reveal';
import { FUNDACION } from '@/lib/data';

const GRADS = [
  'linear-gradient(135deg,var(--terra),var(--terra2))',
  'linear-gradient(135deg,var(--sage),var(--sage2))',
  'linear-gradient(135deg,var(--terra2),var(--sage))',
];

export default function Gallery({ limit }) {
  const items = Number.isInteger(limit) ? FUNDACION.galeria.slice(0, limit) : FUNDACION.galeria;

  return (
    <div className="gallery">
      {items.map((g, i) => (
        <Reveal key={g.texto} className="gph" style={{ background: GRADS[i % 3] }}>
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href={`#${g.icon}`} /></svg>
          <span>{g.texto}</span>
        </Reveal>
      ))}
    </div>
  );
}
