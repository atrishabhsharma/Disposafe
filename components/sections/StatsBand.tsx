'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';

const stats = [
  { value: 40, suffix: '+', label: 'Years of Manufacturing', sub: 'Est. 1984, Faridabad' },
  { value: 40, suffix: '+', label: 'Export Countries', sub: 'Middle East · EU · Africa · Asia' },
  { value: 200, suffix: '+', label: 'Product SKUs', sub: 'Across 8 clinical specialties' },
  { value: 3, suffix: '', label: 'Global Certifications', sub: 'FDA · CE · ISO 13485' },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref as React.RefObject<Element>, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const step = Math.ceil(value / (1400 / 16));
    const t = setInterval(() => {
      start += step;
      if (start >= value) { setCount(value); clearInterval(t); }
      else setCount(start);
    }, 16);
    return () => clearInterval(t);
  }, [isInView, value]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export function StatsBand() {
  return (
    <section style={{ background: '#F7F9FB', borderTop: '1px solid rgba(6,14,26,0.07)', borderBottom: '1px solid rgba(6,14,26,0.07)' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.label}
              className="flex flex-col gap-2 py-10 px-8"
              style={{
                borderRight: i < 3 ? '1px solid rgba(6,14,26,0.07)' : 'none',
                borderLeft: i === 0 ? 'none' : undefined,
              }}>
              <span className="font-heading font-extrabold" style={{
                fontSize: 'clamp(48px, 5vw, 68px)',
                color: '#060E1A',
                lineHeight: 1,
                letterSpacing: '-0.02em',
              }}>
                <Counter value={s.value} suffix={s.suffix} />
              </span>
              <span className="font-heading font-semibold" style={{ fontSize: '13px', color: '#0A7EA4', letterSpacing: '0.01em' }}>
                {s.label}
              </span>
              <span style={{ fontSize: '11px', fontFamily: 'monospace', color: '#9BB5C5', letterSpacing: '0.03em' }}>
                {s.sub}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
