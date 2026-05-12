'use client';

import { useState } from 'react';

interface ProductGalleryProps {
  productName: string;
}

export function ProductGallery({ productName }: ProductGalleryProps) {
  const [selected, setSelected] = useState(0);
  const thumbnails = [0, 1, 2, 3];

  return (
    <div className="flex flex-col gap-3">
      {/* Main image */}
      <div className="aspect-square rounded-[12px] bg-gradient-to-br from-navy-700 to-surface border border-white/10 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3 text-center px-6">
          <div className="w-20 h-20 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
            <svg className="w-10 h-10 text-primary/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
            </svg>
          </div>
          <p className="text-muted text-xs">Product image — View {selected + 1}</p>
          <p className="text-white/20 text-[10px]">{productName}</p>
        </div>
      </div>

      {/* Thumbnails */}
      <div className="flex gap-2">
        {thumbnails.map((i) => (
          <button
            key={i}
            onClick={() => setSelected(i)}
            className={`flex-1 aspect-square rounded-[8px] border transition-colors ${
              selected === i
                ? 'border-primary bg-primary/10'
                : 'border-white/10 bg-white/5 hover:border-white/20'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
