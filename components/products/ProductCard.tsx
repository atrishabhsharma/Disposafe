'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Product } from '@/lib/data/products';
import { categories } from '@/lib/data/categories';
import { useEnquiry } from '@/lib/context/enquiry-context';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem, removeItem, hasItem } = useEnquiry();
  const category = categories.find((c) => c.slug === product.categorySlug);
  const inList = hasItem(product.slug);

  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2 }}
      className="group relative flex flex-col overflow-hidden transition-all duration-300"
      style={{
        background: '#FFFFFF',
        border: '1px solid rgba(11,28,46,0.1)',
        borderRadius: '8px',
        boxShadow: '0 1px 4px rgba(11,28,46,0.05)',
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = 'rgba(10,126,164,0.4)';
        el.style.boxShadow = '0 8px 32px rgba(10,126,164,0.1)';
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = 'rgba(11,28,46,0.1)';
        el.style.boxShadow = '0 1px 4px rgba(11,28,46,0.05)';
      }}
    >
      {/* Image area */}
      <div className="relative h-44 flex items-center justify-center overflow-hidden"
        style={{ background: '#F5F9FC', borderBottom: '1px solid rgba(11,28,46,0.07)' }}>
        <div className="w-16 h-16 rounded-full flex items-center justify-center"
          style={{ background: 'rgba(10,126,164,0.08)', border: '1px solid rgba(10,126,164,0.2)' }}>
          <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="rgba(10,126,164,0.6)" strokeWidth={1.2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
          </svg>
        </div>

        {/* Hover overlay */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-250 flex items-center justify-center"
          style={{ background: 'rgba(10,126,164,0.88)' }}>
          <Link href={`/products/${product.slug}`}
            className="px-4 py-2 text-sm font-semibold rounded-[6px] translate-y-2 group-hover:translate-y-0 transition-transform duration-250"
            style={{ background: '#FFFFFF', color: '#0B1C2E' }}>
            View Details →
          </Link>
        </div>

        {product.isFeatured && (
          <span className="absolute top-3 left-3 text-[10px] font-semibold px-2 py-0.5 rounded-[3px]"
            style={{ background: 'rgba(196,147,48,0.12)', border: '1px solid rgba(196,147,48,0.35)', color: '#A07010' }}>
            Featured
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4 gap-2.5">
        {category && (
          <span style={{ fontSize: '10px', fontFamily: 'monospace', fontWeight: 700, letterSpacing: '0.1em', color: '#0A7EA4', textTransform: 'uppercase' }}>
            {category.name}
          </span>
        )}
        <h3 className="font-heading font-semibold leading-snug" style={{ fontSize: '14px', color: '#060E1A' }}>
          {product.name}
        </h3>
        <p className="leading-relaxed flex-1" style={{ fontSize: '12px', color: '#52707F', lineHeight: 1.55 }}>
          {product.shortDescription}
        </p>
        <div className="flex items-center justify-between pt-2.5" style={{ borderTop: '1px solid rgba(11,28,46,0.07)' }}>
          <Link href={`/products/${product.slug}`}
            className="text-xs font-semibold hover:underline" style={{ color: '#0A7EA4' }}>
            View Details →
          </Link>
          <button
            onClick={() => inList ? removeItem(product.slug) : addItem({ slug: product.slug, name: product.name, categorySlug: product.categorySlug })}
            className="text-xs px-2.5 py-1 rounded-[4px] transition-colors font-medium"
            style={inList
              ? { background: 'rgba(196,147,48,0.1)', border: '1px solid rgba(196,147,48,0.35)', color: '#A07010' }
              : { background: 'transparent', border: '1px solid rgba(11,28,46,0.15)', color: '#52707F' }}
          >
            {inList ? '✓ Added' : '+ Enquire'}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
