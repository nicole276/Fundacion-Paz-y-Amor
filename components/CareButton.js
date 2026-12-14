'use client';
import { FUNDACION, waLink } from '@/lib/data';

export default function CareButton() {
  return (
    <a className="btn alt" href={waLink(FUNDACION.mensajesWA.cuidadores)} target="_blank" rel="noopener noreferrer">
      Solicitar información
    </a>
  );
}
