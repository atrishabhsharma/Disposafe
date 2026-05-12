'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Category } from '@/lib/data/categories';

interface CategoryCardProps {
  category: Category;
  index?: number;
}

const iconPaths: Record<string, string> = {
  droplet: 'M12 2.69l5.66 5.66a8 8 0 11-11.31 0z',
  activity: 'M22 12h-4l-3 9L9 3l-3 9H2',
  scissors: 'M6 3a3 3 0 110 6 3 3 0 010-6zm12 12a3 3 0 110 6 3 3 0 010-6zM20 4L8.12 15.88M14.47 14.48L20 20M8.12 8.12L12 12',
  wind: 'M9.59 4.59A2 2 0 1111 8H2m10.59 11.41A2 2 0 1014 16H2m15.73-8.27A2.5 2.5 0 1119.5 12H2',
  tool: 'M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z',
  circle: 'M12 22a10 10 0 100-20 10 10 0 000 20zm0-14a4 4 0 110 8 4 4 0 010-8z',
  filter: 'M22 3H2l8 9.46V19l4 2v-8.54L22 3z',
  cpu: 'M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18',
};

export function CategoryCard({ category, index = 0 }: CategoryCardProps) {
  const d = iconPaths[category.icon] || iconPaths['circle'];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.45, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
    >
      <Link
        href={`/products?category=${category.slug}`}
        className="group flex flex-col gap-4 p-5 h-full relative overflow-hidden rounded-[4px] transition-all duration-300"
        style={{
          background: '#FFFFFF',
          border: '1px solid rgba(11,28,46,0.1)',
          boxShadow: '0 1px 4px rgba(11,28,46,0.04)',
        }}
        onMouseEnter={(e) => {
          const el = e.currentTarget as HTMLElement;
          el.style.border = '1px solid rgba(10,126,164,0.5)';
          el.style.boxShadow = '0 4px 24px rgba(10,126,164,0.12)';
          el.style.transform = 'translateY(-3px)';
        }}
        onMouseLeave={(e) => {
          const el = e.currentTarget as HTMLElement;
          el.style.border = '1px solid rgba(11,28,46,0.1)';
          el.style.boxShadow = '0 1px 4px rgba(11,28,46,0.04)';
          el.style.transform = 'translateY(0)';
        }}
      >
        {/* Corner accents on hover */}
        <div className="absolute top-0 left-0 w-3 h-3 border-t border-l opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ borderColor: '#0A7EA4' }} />
        <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ borderColor: '#0A7EA4' }} />

        {/* Icon */}
        <div className="w-10 h-10 rounded-[4px] flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-105"
          style={{ background: 'rgba(10,126,164,0.08)', border: '1px solid rgba(10,126,164,0.2)' }}>
          <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ width: '18px', height: '18px', color: '#0A7EA4' }}>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={d} />
          </svg>
        </div>

        {/* Content */}
        <div className="flex flex-col gap-1.5 flex-1">
          <h3 className="font-heading font-semibold text-sm" style={{ color: '#0B1C2E' }}>
            {category.name}
          </h3>
          <p className="text-xs leading-relaxed" style={{ color: '#52707F' }}>{category.description}</p>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 mt-auto" style={{ borderTop: '1px solid rgba(11,28,46,0.07)' }}>
          <span className="text-[11px] font-mono font-medium" style={{ color: '#0A7EA4' }}>{category.productCount}+ products</span>
          <svg className="w-3.5 h-3.5 group-hover:translate-x-1 transition-all duration-200" style={{ color: '#0A7EA4' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </Link>
    </motion.div>
  );
}
