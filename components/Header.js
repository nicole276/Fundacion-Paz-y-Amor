'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';

const LINKS = [
  ['#quienes', 'Quiénes somos'],
  ['#actividades', 'Actividades'],
  ['#turismo', 'Viajes'],
  ['#cuidadores', 'Cuidadores'],
  ['#galeria', 'Galería'],
  ['#voluntariado', 'Voluntariado'],
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <header id="top" className={scrolled ? 'scrolled' : ''}>
      <Link className="brand" href="#inicio" onClick={close}>
        <svg viewBox="0 0 64 64" width="38" height="38"><use href="#logo" /></svg>
        <span>
          Fundación
          <br />
          <em>Paz y Amor</em>
        </span>
      </Link>
      <nav id="nav" className={open ? 'open' : ''} aria-label="Principal">
        {LINKS.map(([href, label]) => (
          <a key={href} href={href} onClick={close}>{label}</a>
        ))}
        <a className="navcta" href="#donar" onClick={close}>Donar</a>
      </nav>
      <button id="menu" aria-label="Menú" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <i /><i /><i />
      </button>
    </header>
  );
}
