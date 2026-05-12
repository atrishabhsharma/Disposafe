'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

interface EnquiryItem {
  slug: string;
  name: string;
  categorySlug: string;
}

interface EnquiryContextType {
  items: EnquiryItem[];
  addItem: (item: EnquiryItem) => void;
  removeItem: (slug: string) => void;
  hasItem: (slug: string) => boolean;
}

const EnquiryContext = createContext<EnquiryContextType>({
  items: [],
  addItem: () => {},
  removeItem: () => {},
  hasItem: () => false,
});

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<EnquiryItem[]>([]);

  const addItem = (item: EnquiryItem) => {
    setItems((prev) => prev.find((i) => i.slug === item.slug) ? prev : [...prev, item]);
  };

  const removeItem = (slug: string) => {
    setItems((prev) => prev.filter((i) => i.slug !== slug));
  };

  const hasItem = (slug: string) => items.some((i) => i.slug === slug);

  return (
    <EnquiryContext.Provider value={{ items, addItem, removeItem, hasItem }}>
      {children}
    </EnquiryContext.Provider>
  );
}

export const useEnquiry = () => useContext(EnquiryContext);
