import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { products, getProductBySlug, getProductsByCategory } from '@/lib/data/products';
import { categories } from '@/lib/data/categories';
import { certifications } from '@/lib/data/certifications';
import { ProductGallery } from '@/components/products/ProductGallery';
import { ProductCard } from '@/components/products/ProductCard';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { AddToEnquiryButton } from '@/components/products/AddToEnquiryButton';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.shortDescription,
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const category = categories.find((c) => c.slug === product.categorySlug);
  const relatedProducts = getProductsByCategory(product.categorySlug)
    .filter((p) => p.slug !== product.slug)
    .slice(0, 3);
  const productCerts = certifications.filter((c) => product.certifications.includes(c.id));

  return (
    <div className="pt-32 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-muted mb-8">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <span>/</span>
          <Link href="/products" className="hover:text-primary transition-colors">Products</Link>
          <span>/</span>
          {category && (
            <>
              <Link href={`/products?category=${category.slug}`} className="hover:text-primary transition-colors">{category.name}</Link>
              <span>/</span>
            </>
          )}
          <span className="truncate" style={{color:"#7A95AA"}}>{product.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Gallery */}
          <ProductGallery productName={product.name} categorySlug={product.categorySlug} productSlug={product.slug} />

          {/* Details */}
          <div className="flex flex-col gap-6">
            {category && (
              <Badge variant="teal">{category.name}</Badge>
            )}
            <h1 className="font-heading font-extrabold text-3xl sm:text-4xl leading-tight" style={{color:"#060E1A"}}>
              {product.name}
            </h1>
            <p className="text-muted text-base leading-relaxed">{product.fullDescription}</p>

            {/* Features */}
            <div>
              <h3 className="font-semibold text-sm mb-3 uppercase tracking-wider" style={{color:"#0B1C2E"}}>Key Features</h3>
              <ul className="space-y-2">
                {product.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm" style={{color:"#52707F"}}>
                    <svg className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            {/* Certifications */}
            {productCerts.length > 0 && (
              <div>
                <h3 className="font-semibold text-sm mb-3 uppercase tracking-wider" style={{color:"#0B1C2E"}}>Applicable Certifications</h3>
                <div className="flex flex-wrap gap-2">
                  {productCerts.map((c) => (
                    <Badge key={c.id} variant="gold">✓ {c.shortName}</Badge>
                  ))}
                </div>
              </div>
            )}

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 pt-2">
              <Button variant="primary" href="/contact">Request a Sample</Button>
              <AddToEnquiryButton product={product} />
            </div>
          </div>
        </div>

        {/* Variants table */}
        {product.variants.length > 0 && (
          <div className="mb-16">
            <h2 className="font-heading font-bold text-xl mb-4" style={{color:"#060E1A"}}>Available Sizes & Variants</h2>
            <div className="rounded-[12px] overflow-hidden" style={{border:'1px solid rgba(11,28,46,0.1)'}}>
              <table className="w-full text-sm">
                <thead>
                  <tr style={{background:'#EEF4FA', borderBottom:'1px solid rgba(11,28,46,0.08)'}}>
                    <th className="text-left px-4 py-3 font-medium" style={{color:'#52707F'}}>Size</th>
                    {product.variants[0].gauge && <th className="text-left px-4 py-3 font-medium" style={{color:'#52707F'}}>Gauge</th>}
                    {product.variants[0].length && <th className="text-left px-4 py-3 font-medium" style={{color:'#52707F'}}>Length</th>}
                    {product.variants[0].color && <th className="text-left px-4 py-3 font-medium" style={{color:'#52707F'}}>Colour Code</th>}
                  </tr>
                </thead>
                <tbody>
                  {product.variants.map((v, i) => (
                    <tr key={i} style={{borderBottom:'1px solid rgba(11,28,46,0.05)', background: i % 2 === 0 ? '#FFFFFF' : '#F8FBFD'}}>
                      <td className="px-4 py-3" style={{color:"#060E1A"}}>{v.size}</td>
                      {product.variants[0].gauge && <td className="px-4 py-3" style={{color:"#52707F"}}>{v.gauge || '—'}</td>}
                      {product.variants[0].length && <td className="px-4 py-3" style={{color:"#52707F"}}>{v.length || '—'}</td>}
                      {product.variants[0].color && <td className="px-4 py-3" style={{color:"#52707F"}}>{v.color || '—'}</td>}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Related products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="font-heading font-bold text-xl mb-6" style={{color:"#060E1A"}}>Related Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {relatedProducts.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
