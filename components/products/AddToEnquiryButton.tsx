'use client';

import { Product } from '@/lib/data/products';
import { useEnquiry } from '@/lib/context/enquiry-context';
import { Button } from '@/components/ui/Button';

interface AddToEnquiryButtonProps {
  product: Product;
}

export function AddToEnquiryButton({ product }: AddToEnquiryButtonProps) {
  const { addItem, hasItem, removeItem } = useEnquiry();
  const inList = hasItem(product.slug);

  return (
    <Button
      variant={inList ? 'ghost' : 'outline'}
      onClick={() => inList ? removeItem(product.slug) : addItem({ slug: product.slug, name: product.name, categorySlug: product.categorySlug })}
    >
      {inList ? '✓ Added to Enquiry' : '+ Add to Enquiry List'}
    </Button>
  );
}
