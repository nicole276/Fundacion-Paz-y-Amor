'use client';
import { FUNDACION, waLink } from '@/lib/data';

export default function WhatsAppFab() {
  if (!FUNDACION.contacto.whatsapp) return null;
  return (
    <a
      className="waFab"
      href={waLink('Hola, tengo una pregunta para la Fundación Paz y Amor.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp a la Fundación Paz y Amor"
    >
      <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" focusable="false"><use href="#ic-wa" /></svg>
    </a>
  );
}
