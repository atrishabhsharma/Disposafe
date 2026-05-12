'use client';

import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { categories } from '@/lib/data/categories';

export function CategoryGrid() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref as React.RefObject<Element>, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="bg-white" style={{ borderBottom: '1px solid rgba(6,14,26,0.07)' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-28">

        {/* Section header */}
        <div className="flex items-end justify-between mb-14" style={{ borderBottom: '1px solid rgba(6,14,26,0.08)', paddingBottom: '24px' }}>
          <div className="flex flex-col gap-2">
            <span style={{ fontSize: '10px', fontFamily: 'monospace', fontWeight: 700, letterSpacing: '0.18em', color: '#0A7EA4', textTransform: 'uppercase' }}>
              Product Portfolio
            </span>
            <h2 className="font-heading font-extrabold" style={{ fontSize: 'clamp(36px, 4vw, 56px)', color: '#060E1A', lineHeight: 1, letterSpacing: '-0.01em' }}>
              8 Clinical Specialties
            </h2>
          </div>
          <Link href="/products" className="hidden sm:flex items-center gap-2 group"
            style={{ fontSize: '12px', fontFamily: 'monospace', fontWeight: 600, color: '#0A7EA4', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            All Products
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="group-hover:translate-x-1 transition-transform">
              <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>

        {/* Category list — two columns of 4 */}
        <div className="grid lg:grid-cols-2 gap-0">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.slug}
              initial={{ opacity: 0, y: 12 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.04 }}
            >
              <Link
                href={`/products?category=${cat.slug}`}
                className="group flex items-center justify-between py-5 px-0 cursor-pointer transition-all duration-200"
                style={{
                  borderBottom: '1px solid rgba(6,14,26,0.07)',
                  borderLeft: '2px solid transparent',
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderLeftColor = '#0A7EA4';
                  el.style.paddingLeft = '16px';
                  el.style.background = 'rgba(10,126,164,0.025)';
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderLeftColor = 'transparent';
                  el.style.paddingLeft = '0px';
                  el.style.background = 'transparent';
                }}
              >
                {/* Left: name + desc */}
                <div className="flex flex-col gap-0.5">
                  <span className="font-heading font-semibold" style={{ fontSize: '16px', color: '#060E1A', letterSpacing: '0.005em' }}>
                    {cat.name}
                  </span>
                  <span style={{ fontSize: '12px', color: '#7A95AA', lineHeight: 1.4 }}>
                    {cat.description}
                  </span>
                </div>

                {/* Right: count + arrow */}
                <div className="flex items-center gap-3 flex-shrink-0 ml-4">
                  <span style={{ fontSize: '12px', fontFamily: 'monospace', color: '#B0C4D0', fontWeight: 600 }}>
                    {cat.productCount.toString().padStart(2, '0')}+
                  </span>
                  <div className="w-7 h-7 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200" style={{ background: 'rgba(10,126,164,0.1)' }}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#0A7EA4" strokeWidth={2}>
                      <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Total count */}
        <div className="flex items-center justify-between pt-6 mt-2">
          <span style={{ fontSize: '11px', fontFamily: 'monospace', color: '#B0C4D0', letterSpacing: '0.06em' }}>
            TOTAL: 165+ PRODUCTS ACROSS ALL CATEGORIES
          </span>
          <Link href="/products" className="sm:hidden text-xs font-medium" style={{ color: '#0A7EA4' }}>
            View all →
          </Link>
        </div>
      </div>
    </section>
  );
}
