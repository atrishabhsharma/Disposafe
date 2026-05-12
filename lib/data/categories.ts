export interface Category {
  slug: string;
  name: string;
  description: string;
  productCount: number;
  icon: string;
}

export const categories: Category[] = [
  {
    slug: 'vascular-access',
    name: 'Vascular Access',
    description: 'IV cannulas, catheters, and port devices for reliable venous access',
    productCount: 28,
    icon: 'droplet',
  },
  {
    slug: 'infusion-therapy',
    name: 'Infusion Therapy',
    description: 'IV sets, burette sets, and fluid management systems',
    productCount: 22,
    icon: 'activity',
  },
  {
    slug: 'surgery',
    name: 'Surgery',
    description: 'Surgical drapes, gloves, gowns, and procedural kits',
    productCount: 35,
    icon: 'scissors',
  },
  {
    slug: 'respiratory-care',
    name: 'Respiratory Care',
    description: 'Oxygen masks, nebulizers, and airway management devices',
    productCount: 18,
    icon: 'wind',
  },
  {
    slug: 'blades-scalpels',
    name: 'Blades & Scalpels',
    description: 'Surgical blades and scalpel handles in all standard sizes',
    productCount: 14,
    icon: 'tool',
  },
  {
    slug: 'urology',
    name: 'Urology',
    description: 'Foley catheters, drainage bags, and urological care products',
    productCount: 20,
    icon: 'circle',
  },
  {
    slug: 'renal',
    name: 'Renal',
    description: 'AV fistula needles, dialysis tubing, and renal care accessories',
    productCount: 16,
    icon: 'filter',
  },
  {
    slug: 'gastroenterology',
    name: 'Gastroenterology',
    description: 'Nasogastric tubes, feeding sets, and GI diagnostic devices',
    productCount: 12,
    icon: 'cpu',
  },
];
