'use client';
import { useEffect, useRef, useState } from 'react';

/* Envuelve cualquier bloque y lo anima al entrar en pantalla (clase .rv / .in definida en globals.css) */
export default function Reveal({ as: Tag = 'div', className = '', delay = 0, style, children, ...rest }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setInView(true)),
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`rv ${inView ? 'in' : ''} ${className}`.trim()}
      style={{ ...style, ...(delay ? { transitionDelay: `${delay}ms` } : null) }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
