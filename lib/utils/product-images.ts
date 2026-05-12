// Curated Unsplash medical device images per category
const categoryImages: Record<string, string> = {
  'vascular-access':
    'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&q=80&fit=crop',
  'infusion-therapy':
    'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&q=80&fit=crop',
  'surgery':
    'https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?w=600&q=80&fit=crop',
  'respiratory-care':
    'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&q=80&fit=crop',
  'blades-scalpels':
    'https://images.unsplash.com/photo-1530026186672-2cd00ffc50fe?w=600&q=80&fit=crop',
  'urology':
    'https://images.unsplash.com/photo-1582560475093-ba66accbc424?w=600&q=80&fit=crop',
  'renal':
    'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&q=80&fit=crop',
  'gastroenterology':
    'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=600&q=80&fit=crop',
};

// Per-product variation: offset into category pool by product index
const categoryPools: Record<string, string[]> = {
  'vascular-access': [
    'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&q=80&fit=crop',
    'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&q=80&fit=crop',
    'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&q=80&fit=crop',
  ],
  'infusion-therapy': [
    'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&q=80&fit=crop',
    'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&q=80&fit=crop',
  ],
  'surgery': [
    'https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?w=600&q=80&fit=crop',
    'https://images.unsplash.com/photo-1530026186672-2cd00ffc50fe?w=600&q=80&fit=crop',
  ],
  'respiratory-care': [
    'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&q=80&fit=crop',
  ],
  'blades-scalpels': [
    'https://images.unsplash.com/photo-1530026186672-2cd00ffc50fe?w=600&q=80&fit=crop',
    'https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?w=600&q=80&fit=crop',
  ],
  'urology': [
    'https://images.unsplash.com/photo-1582560475093-ba66accbc424?w=600&q=80&fit=crop',
  ],
  'renal': [
    'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&q=80&fit=crop',
  ],
  'gastroenterology': [
    'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=600&q=80&fit=crop',
  ],
};

export function getCategoryImage(categorySlug: string): string {
  return categoryImages[categorySlug] ?? categoryImages['vascular-access'];
}

export function getProductImage(categorySlug: string, slug: string): string {
  const pool = categoryPools[categorySlug] ?? categoryPools['vascular-access'];
  // deterministic pick based on slug chars
  const index = slug.charCodeAt(0) % pool.length;
  return pool[index];
}
