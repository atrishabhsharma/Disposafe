'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';

interface StatCounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  duration?: number;
}

export function StatCounter({ value, suffix = '', prefix = '', label, duration = 1800 }: StatCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const step = Math.ceil(value / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= value) { setCount(value); clearInterval(timer); }
      else setCount(start);
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, value, duration]);

  return (
    <div ref={ref} className="flex flex-col items-center gap-1.5">
      <span className="font-heading font-extrabold text-5xl md:text-6xl tracking-tight" style={{ color: '#0A7EA4' }}>
        {prefix}{count}{suffix}
      </span>
      <span className="text-xs tracking-wide text-center" style={{ color: '#52707F' }}>{label}</span>
    </div>
  );
}
