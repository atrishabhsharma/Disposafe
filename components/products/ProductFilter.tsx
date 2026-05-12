'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { categories } from '@/lib/data/categories';

export function ProductFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentCategory = searchParams.get('category') || 'all';

  const setCategory = (slug: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (slug === 'all') params.delete('category');
    else params.set('category', slug);
    router.push(`/products?${params.toString()}`);
  };

  const itemStyle = (active: boolean): React.CSSProperties => active
    ? {
        background: '#0A7EA4',
        color: '#FFFFFF',
        borderRadius: '6px',
        border: 'none',
      }
    : {
        background: 'transparent',
        color: '#3A5568',
        borderRadius: '6px',
        border: 'none',
      };

  return (
    <div className="flex flex-col gap-3">
      <h3 className="font-heading font-semibold text-sm uppercase tracking-widest" style={{ color: '#0B1C2E' }}>
        Categories
      </h3>
      <ul className="flex flex-col gap-0.5">
        {[{ name: 'All Products', slug: 'all', productCount: null }, ...categories].map((cat) => {
          const active = currentCategory === cat.slug;
          return (
            <li key={cat.slug}>
              <button
                onClick={() => setCategory(cat.slug)}
                className="w-full text-left px-3 py-2 text-sm flex items-center justify-between transition-all duration-150"
                style={itemStyle(active)}
                onMouseEnter={(e) => {
                  if (!active) {
                    (e.currentTarget as HTMLElement).style.background = '#EEF4FA';
                    (e.currentTarget as HTMLElement).style.color = '#0B1C2E';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!active) {
                    (e.currentTarget as HTMLElement).style.background = 'transparent';
                    (e.currentTarget as HTMLElement).style.color = '#3A5568';
                  }
                }}
              >
                <span className={active ? 'font-semibold' : ''}>{cat.name}</span>
                {cat.productCount != null && (
                  <span style={{ fontSize: '11px', fontFamily: 'monospace', opacity: active ? 0.8 : 0.5 }}>
                    {cat.productCount}
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
