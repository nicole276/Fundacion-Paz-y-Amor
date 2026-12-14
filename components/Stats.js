'use client';
import { useEffect, useRef, useState } from 'react';

const ITEMS = [
  { to: 120, label: 'abuelos acompañados' },
  { to: 9, label: 'años de labor' },
  { to: 40, label: 'voluntarios activos' },
];

function Counter({ to, started }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!started) return;
    const t0 = performance.now(), dur = 1400;
    let raf;
    const tick = (t) => {
      const k = Math.min(1, (t - t0) / dur);
      setVal(Math.round(to * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [started, to]);
  return <b>{val}</b>;
}

export default function Stats() {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setInView(true)),
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`stats rv ${inView ? 'in' : ''}`}>
      {ITEMS.map((it) => (
        <div key={it.label}>
          <Counter to={it.to} started={inView} />
          <span>{it.label}</span>
        </div>
      ))}
    </div>
  );
}
