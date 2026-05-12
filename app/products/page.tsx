import type { Metadata } from 'next';
import { Suspense } from 'react';
import { products } from '@/lib/data/products';
import { categories } from '@/lib/data/categories';
import { ProductCard } from '@/components/products/ProductCard';
import { ProductFilter } from '@/components/products/ProductFilter';

export const metadata: Metadata = {
  title: 'Products — Full Portfolio',
  description:
    'Browse 200+ disposable medical devices from Disposafe — IV cannulas, infusion sets, surgical blades, respiratory care, urology, renal, and gastroenterology products.',
};

interface PageProps {
  searchParams: Promise<{ category?: string; q?: string }>;
}

export default async function ProductsPage({ searchParams }: PageProps) {
  const { category, q } = await searchParams;

  const filtered = products.filter((p) => {
    const matchesCat = !category || p.categorySlug === category;
    const matchesQ = !q || p.name.toLowerCase().includes(q.toLowerCase()) || p.shortDescription.toLowerCase().includes(q.toLowerCase());
    return matchesCat && matchesQ;
  });

  const currentCat = categories.find((c) => c.slug === category);

  return (
    <div className="pt-32 min-h-screen bg-white">
      {/* Page header */}
      <div className="border-b" style={{ borderColor: 'rgba(11,28,46,0.08)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10">
          <div className="flex flex-col gap-1">
            <span style={{ fontSize: '10px', fontFamily: 'monospace', fontWeight: 700, letterSpacing: '0.18em', color: '#0A7EA4', textTransform: 'uppercase' }}>
              Product Portfolio
            </span>
            <h1 className="font-heading font-extrabold" style={{ fontSize: 'clamp(32px, 4vw, 52px)', color: '#060E1A', lineHeight: 1, letterSpacing: '-0.01em' }}>
              {currentCat?.name ?? 'All Products'}
            </h1>
            {currentCat && (
              <p className="mt-1" style={{ fontSize: '14px', color: '#52707F' }}>{currentCat.description}</p>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10">
        <div className="flex gap-10">
          {/* Sidebar */}
          <aside className="hidden lg:block w-52 flex-shrink-0">
            <div className="sticky top-28">
              <Suspense>
                <ProductFilter />
              </Suspense>
            </div>
          </aside>

          {/* Product grid */}
          <div className="flex-1 min-w-0">
            <p className="mb-6" style={{ fontSize: '12px', fontFamily: 'monospace', color: '#9BB5C5', letterSpacing: '0.06em' }}>
              {filtered.length} PRODUCTS FOUND
            </p>
            {filtered.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {filtered.map((p) => (
                  <ProductCard key={p.slug} product={p} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p style={{ fontSize: '16px', color: '#52707F' }}>No products found.</p>
                <a href="/products" className="text-sm mt-2 block hover:underline" style={{ color: '#0A7EA4' }}>
                  Clear filters →
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
