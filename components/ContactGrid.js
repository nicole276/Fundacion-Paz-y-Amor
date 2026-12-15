import Reveal from './Reveal';
import { FUNDACION } from '@/lib/data';

export default function ContactGrid() {
  const { telefono, email, direccion, instagram } = FUNDACION.contacto;
  return (
    <Reveal as="div" className="contactGrid">
      {telefono && (
        <a href={`tel:${telefono.replace(/\s/g, '')}`}>
          <b>Teléfono</b>{telefono}
        </a>
      )}
      {email && (
        <a href={`mailto:${email}`}>
          <b>Correo</b>{email}
        </a>
      )}
      {direccion && (
        <div>
          <b>Dirección</b>{direccion}
        </div>
      )}
      {instagram && (
        <a href={`https://instagram.com/${instagram.replace('@', '')}`} target="_blank" rel="noopener noreferrer">
          <b>Instagram</b>@{instagram.replace('@', '')}
        </a>
      )}
    </Reveal>
  );
}
