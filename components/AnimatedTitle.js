'use client';
import { useEffect, useState } from 'react';

/* Título del hero con letras que entran una a una; <em> entra como bloque completo */
export default function AnimatedTitle() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setReady(true)));
    return () => cancelAnimationFrame(id);
  }, []);

  let i = 0;
  const chars = (line) => [...line].map((c) => (
    <span key={i} className="ch" style={{ '--i': i++ }}>{c === ' ' ? ' ' : c}</span>
  ));

  return (
    <h1 className={ready ? 'go' : ''}>
      {chars('Acompañamos a')}
      <br />
      <em className="ch" style={{ '--i': i++ }}>nuestros abuelos</em>
      <br />
      {chars('con amor')}
    </h1>
  );
}
