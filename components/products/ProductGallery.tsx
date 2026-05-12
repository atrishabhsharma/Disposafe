'use client';

import { useState } from 'react';
import Image from 'next/image';
import { getProductImage, getCategoryImage } from '@/lib/utils/product-images';

interface ProductGalleryProps {
  productName: string;
  categorySlug?: string;
  productSlug?: string;
}

export function ProductGallery({ productName, categorySlug = 'vascular-access', productSlug = '' }: ProductGalleryProps) {
  const [selected, setSelected] = useState(0);

  const images = [
    getProductImage(categorySlug, productSlug),
    getCategoryImage(categorySlug),
    getProductImage(categorySlug, productSlug + 'b'),
    getProductImage(categorySlug, productSlug + 'c'),
  ];

  return (
    <div className="flex flex-col gap-3">
      {/* Main image */}
      <div className="relative aspect-square rounded-[8px] overflow-hidden" style={{ background: '#F5F9FC', border: '1px solid rgba(11,28,46,0.08)' }}>
        <Image
          src={images[selected]}
          alt={`${productName} — view ${selected + 1}`}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
          priority
        />
      </div>

      {/* Thumbnails */}
      <div className="flex gap-2">
        {images.map((src, i) => (
          <button
            key={i}
            onClick={() => setSelected(i)}
            className="relative flex-1 aspect-square rounded-[6px] overflow-hidden transition-all"
            style={{
              border: selected === i ? '2px solid #0A7EA4' : '2px solid rgba(11,28,46,0.1)',
              background: '#F5F9FC',
            }}
          >
            <Image
              src={src}
              alt={`${productName} view ${i + 1}`}
              fill
              className="object-cover"
              sizes="80px"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
