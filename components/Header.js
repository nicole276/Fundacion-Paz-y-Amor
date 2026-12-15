'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const LINKS = [
  ['/quienes-somos', 'Quiénes somos'],
  ['/actividades', 'Actividades'],
  ['/viajes', 'Viajes'],
  ['#cuidadores', 'Cuidadores'],
  ['#galeria', 'Galería'],
  ['#voluntariado', 'Voluntariado'],
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    addEventListener('keydown', onKeyDown);
    return () => removeEventListener('keydown', onKeyDown);
  }, [open]);

  const close = () => setOpen(false);
  const hrefFor = (href) => (href.startsWith('#') && !isHome ? `/${href}` : href);

  return (
    <header id="top" className={scrolled ? 'scrolled' : ''}>
      <Link className="brand" href={isHome ? '#inicio' : '/'} onClick={close}>
        <svg viewBox="0 0 64 64" width="38" height="38" aria-hidden="true" focusable="false"><use href="#logo" /></svg>
        <span>
          Fundación
          <br />
          <em>Paz y Amor</em>
        </span>
      </Link>
      <nav id="nav" className={open ? 'open' : ''} aria-label="Principal">
        {LINKS.map(([href, label]) => (
          <Link
            key={href}
            href={hrefFor(href)}
            onClick={close}
            aria-current={pathname === href ? 'page' : undefined}
          >
            {label}
          </Link>
        ))}
        <Link className="navcta" href="/actividades#donar" onClick={close}>Donar</Link>
      </nav>
      <button
        id="menu"
        type="button"
        aria-label="Menú"
        aria-controls="nav"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <i /><i /><i />
      </button>
    </header>
  );
}
