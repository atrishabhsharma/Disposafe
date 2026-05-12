'use client';

import { useState } from 'react';
import Link from 'next/link';

export function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;
  return (
    <div className="relative z-50 bg-primary/95 text-white text-xs py-2 px-4 text-center flex items-center justify-center gap-2">
      <span>
        🌍 Now exhibiting at <strong>Arab Health 2026</strong> — Dubai · Feb 9–12 · Booth NC.10 ·{' '}
        <Link href="/contact" className="underline underline-offset-2 font-semibold hover:text-accent transition-colors">
          Meet Us →
        </Link>
      </span>
      <button
        onClick={() => setDismissed(true)}
        className="absolute right-4 text-white/70 hover:text-white text-sm leading-none"
        aria-label="Dismiss announcement"
      >
        ×
      </button>
    </div>
  );
}
