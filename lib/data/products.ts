export interface ProductVariant {
  size: string;
  gauge?: string;
  length?: string;
  color?: string;
}

export interface Product {
  slug: string;
  name: string;
  categorySlug: string;
  shortDescription: string;
  fullDescription: string;
  features: string[];
  variants: ProductVariant[];
  certifications: string[];
  isFeatured?: boolean;
  tags?: string[];
}

export const products: Product[] = [
  // VASCULAR ACCESS
  {
    slug: 'disposeal-blood-control-iv-cannula',
    name: 'Disposeal+™ Blood Control IV Cannula',
    categorySlug: 'vascular-access',
    shortDescription: 'Safety IV cannula with integrated blood control septum — eliminates blood exposure on insertion',
    fullDescription:
      'The Disposeal+™ Blood Control IV Cannula features a patented dual-chamber design that seals blood flow the moment the needle is withdrawn. Engineered for high-acuity environments where exposure risk is a clinical priority, it combines passive safety with one-handed activation.',
    features: [
      'Integrated blood control septum — zero blood flashback on withdrawal',
      'Passive needle retraction with audible click confirmation',
      'Injection-moulded kink-resistant polyurethane catheter',
      'Wings for secure tape fixation',
      'Available in standard and long catheter lengths',
      'Latex-free, DEHP-free construction',
    ],
    variants: [
      { size: '14G', gauge: '14', length: '45mm', color: 'Orange' },
      { size: '16G', gauge: '16', length: '45mm', color: 'Grey' },
      { size: '18G', gauge: '18', length: '45mm', color: 'Green' },
      { size: '20G', gauge: '20', length: '32mm', color: 'Pink' },
      { size: '22G', gauge: '22', length: '25mm', color: 'Blue' },
      { size: '24G', gauge: '24', length: '19mm', color: 'Yellow' },
    ],
    certifications: ['fda-510k', 'ce-mdr', 'iso-13485'],
    isFeatured: true,
    tags: ['blood control', 'safety', 'IV access'],
  },
  {
    slug: 'standard-iv-cannula',
    name: 'Disposafe Standard IV Cannula',
    categorySlug: 'vascular-access',
    shortDescription: 'High-flow PTFE-coated IV cannula for routine venous access',
    fullDescription:
      'Reliable, cost-effective IV cannula with a PTFE-coated catheter for smooth insertion and minimal vessel trauma. Colour-coded caps and wings match ISO 10555 standards.',
    features: [
      'PTFE-coated catheter for low insertion force',
      'Back-eye design for immediate blood flashback confirmation',
      'Translucent chamber for visual verification',
      'ISO 10555 colour-coded hub',
      'Individual sterile packaging',
    ],
    variants: [
      { size: '16G', gauge: '16', length: '45mm', color: 'Grey' },
      { size: '18G', gauge: '18', length: '45mm', color: 'Green' },
      { size: '20G', gauge: '20', length: '32mm', color: 'Pink' },
      { size: '22G', gauge: '22', length: '25mm', color: 'Blue' },
      { size: '24G', gauge: '24', length: '19mm', color: 'Yellow' },
      { size: '26G', gauge: '26', length: '19mm', color: 'Violet' },
    ],
    certifications: ['ce-mdr', 'iso-13485', 'cdsco'],
    tags: ['standard', 'PTFE', 'IV access'],
  },
  {
    slug: 'winged-infusion-set',
    name: 'Winged Infusion Set (Butterfly Needle)',
    categorySlug: 'vascular-access',
    shortDescription: 'Flexible-wing steel needle set for short-term infusions and blood sampling',
    fullDescription:
      'Precision-bevelled ultra-thin-wall needle with flexible PVC wings for controlled insertion. Transparent tubing allows air-bubble detection. Suitable for paediatric and geriatric patients.',
    features: [
      'Ultra-thin-wall tri-bevel needle for minimal trauma',
      'Flexible PVC wings for precise finger control',
      '20cm transparent PVC tubing',
      'Colour-coded hub and wings by gauge',
      'Available with or without injection port',
    ],
    variants: [
      { size: '19G', gauge: '19', color: 'Cream' },
      { size: '21G', gauge: '21', color: 'Green' },
      { size: '23G', gauge: '23', color: 'Blue' },
      { size: '25G', gauge: '25', color: 'Orange' },
      { size: '27G', gauge: '27', color: 'Grey' },
    ],
    certifications: ['ce-mdr', 'iso-13485', 'cdsco'],
    tags: ['butterfly', 'paediatric', 'blood sampling'],
  },
  {
    slug: 'central-venous-catheter',
    name: 'Central Venous Catheter (CVC) — Triple Lumen',
    categorySlug: 'vascular-access',
    shortDescription: 'Triple-lumen CVC for simultaneous multi-drug infusion in critical care',
    fullDescription:
      'Soft polyurethane CVC with three independently accessible lumens. Radiopaque stripe for X-ray positioning confirmation. Includes full insertion kit with dilator, guidewire, and stabilisation dressing.',
    features: [
      'Soft medical-grade polyurethane — reduces vessel wall irritation',
      'Radiopaque stripe visible on plain X-ray',
      'Three lumens with colour-coded Luer-lock hubs',
      'Seldinger technique guidewire included',
      'Anti-kink support near hub',
      'Kit includes: needle, syringe, guidewire, dilator, catheter, suture wing',
    ],
    variants: [
      { size: '5Fr / 15cm', length: '15cm' },
      { size: '7Fr / 20cm', length: '20cm' },
      { size: '7Fr / 30cm', length: '30cm' },
    ],
    certifications: ['fda-510k', 'ce-mdr', 'iso-13485'],
    tags: ['CVC', 'critical care', 'triple lumen'],
  },
  {
    slug: 'arterial-line-catheter',
    name: 'Arterial Line Catheter',
    categorySlug: 'vascular-access',
    shortDescription: 'Continuous arterial pressure monitoring catheter with integrated guidewire',
    fullDescription:
      'Radial artery catheter for real-time haemodynamic monitoring in ICU and OR settings. Clear safety shield with passive retraction.',
    features: [
      'Intravascular catheter with passive safety shield',
      'Seldinger and integrated guidewire options',
      'Radiopaque catheter for position confirmation',
      'Clear flashback chamber for arterial confirmation',
      'Secure Luer-lock hub',
    ],
    variants: [
      { size: '20G / 45mm', gauge: '20', length: '45mm' },
      { size: '20G / 80mm', gauge: '20', length: '80mm' },
    ],
    certifications: ['ce-mdr', 'iso-13485'],
    tags: ['arterial', 'ICU', 'monitoring'],
  },

  // INFUSION THERAPY
  {
    slug: 'standard-iv-administration-set',
    name: 'Standard IV Administration Set',
    categorySlug: 'infusion-therapy',
    shortDescription: '15-drop/mL macro-drip IV set for standard fluid administration',
    fullDescription:
      'PVC-free IV administration set with 15-drop macro-drip chamber. Anti-siphon valve prevents accidental free-flow. Roller clamp flow control.',
    features: [
      'DEHP-free, latex-free PVC formulation',
      'Pre-piercing 15 drops/mL drip chamber',
      'Anti-siphon valve on drip chamber',
      'Roller clamp for stepless flow control',
      '150cm tubing length',
      'Luer-lock needle or needleless spike options',
    ],
    variants: [
      { size: 'Standard — 150cm' },
      { size: 'Long — 200cm' },
      { size: 'With Injection Port' },
      { size: 'With Airway Tube' },
    ],
    certifications: ['ce-mdr', 'iso-13485', 'cdsco'],
    tags: ['IV set', 'fluid', 'drip'],
  },
  {
    slug: 'paediatric-burette-set',
    name: 'Paediatric Burette IV Set',
    categorySlug: 'infusion-therapy',
    shortDescription: '150mL calibrated burette for precise paediatric volume-controlled infusions',
    fullDescription:
      'Precision 150mL graduated burette with 60-drop micro-drip chamber. Designed for NICU and paediatric ward where volume accuracy is critical.',
    features: [
      '150mL calibrated burette with 1mL graduations',
      '60 drops/mL micro-drip chamber',
      'Air-vent filter to prevent air embolism',
      'T-connector injection port on burette',
      'Roller clamp + slide clamp',
      'Latex-free throughout',
    ],
    variants: [
      { size: '150mL burette — 110cm tubing' },
      { size: '150mL burette — with injection port' },
    ],
    certifications: ['ce-mdr', 'iso-13485', 'cdsco'],
    tags: ['paediatric', 'burette', 'NICU'],
  },
  {
    slug: 'blood-transfusion-set',
    name: 'Blood Transfusion Set',
    categorySlug: 'infusion-therapy',
    shortDescription: 'Blood administration set with integral 200μm blood filter',
    fullDescription:
      'Dedicated blood transfusion administration set with an inline 200μm screen filter to remove microaggregates. Large-bore 15-drop drip chamber for rapid administration.',
    features: [
      '200μm integral screen filter',
      'Large-bore 15-drop drip chamber',
      'Short 110cm tubing for minimal priming volume',
      '18G needle or Luer-lock spike',
      'Available with Y-site injection port',
      'Latex-free',
    ],
    variants: [
      { size: 'Standard — 110cm' },
      { size: 'With Y-site port' },
    ],
    certifications: ['fda-510k', 'ce-mdr', 'iso-13485'],
    tags: ['blood', 'transfusion', 'filter'],
  },

  // SURGERY
  {
    slug: 'sterile-surgical-gloves',
    name: 'Sterile Surgical Latex Gloves',
    categorySlug: 'surgery',
    shortDescription: 'Powder-free sterile surgical gloves with anatomical pre-curving',
    fullDescription:
      'Radiation-sterilised natural latex surgical gloves with anatomical shape for reduced hand fatigue. AQL 1.0 tested per ASTM D3577.',
    features: [
      'Powder-free — zero cornstarch contamination risk',
      'Anatomical pre-curving reduces hand fatigue',
      'AQL 1.0 quality — exceeds ASTM D3577',
      'Beaded cuff prevents roll-back',
      'Tactile sensitivity preserved to 0.10mm wall gauge',
      'Individual foil pouch sterile packaging',
    ],
    variants: [
      { size: '6.0' }, { size: '6.5' }, { size: '7.0' }, { size: '7.5' }, { size: '8.0' }, { size: '8.5' },
    ],
    certifications: ['ce-mdr', 'iso-13485', 'cdsco'],
    tags: ['gloves', 'latex', 'sterile'],
  },
  {
    slug: 'surgical-drape-kit',
    name: 'Universal Surgical Drape Kit',
    categorySlug: 'surgery',
    shortDescription: 'SMS non-woven sterile drape pack for general surgical procedures',
    fullDescription:
      'Complete SMS draping system for general surgery. Fluid-repellent, anti-static fabric with fenestrated aperture and adhesive incise film.',
    features: [
      'SMS 60gsm spunlace non-woven fabric',
      'Fluid repellent coating — passes AATCC 42/127',
      'Self-adhesive reinforced aperture ring',
      'Radiopaque thread marker',
      'EO-sterilised individually wrapped',
      'Custom procedure kits available on OEM basis',
    ],
    variants: [
      { size: 'Universal Kit — 6 piece' },
      { size: 'Laparoscopy Kit — 8 piece' },
      { size: 'Orthopaedic Kit — 10 piece' },
    ],
    certifications: ['ce-mdr', 'iso-13485'],
    tags: ['drape', 'SMS', 'sterile'],
  },

  // RESPIRATORY CARE
  {
    slug: 'simple-oxygen-face-mask',
    name: 'Simple Oxygen Face Mask',
    categorySlug: 'respiratory-care',
    shortDescription: 'Disposable oxygen delivery mask — delivers 35–55% FiO₂ at 5–10 L/min',
    fullDescription:
      'Medical-grade PVC oxygen mask with anatomical nose clip and elastic head strap. Soft pliable body conforms to facial contours without pressure points.',
    features: [
      'Medical-grade non-toxic PVC body',
      'Aluminium nose clip — mouldable for airtight seal',
      'Side ports for CO₂ exhalation',
      '210cm oxygen supply tubing',
      'Individually wrapped sterile packaging',
      'Available adult and paediatric sizes',
    ],
    variants: [
      { size: 'Adult' },
      { size: 'Paediatric' },
      { size: 'Infant' },
    ],
    certifications: ['ce-mdr', 'iso-13485', 'cdsco'],
    tags: ['oxygen', 'mask', 'respiratory'],
  },
  {
    slug: 'non-rebreather-oxygen-mask',
    name: 'Non-Rebreather Oxygen Mask',
    categorySlug: 'respiratory-care',
    shortDescription: 'High-concentration oxygen mask delivering up to 95% FiO₂ via reservoir bag',
    fullDescription:
      'One-way valve reservoir-bag mask for high-flow oxygen therapy in emergency and ICU settings. Double exhalation valves prevent CO₂ rebreathing.',
    features: [
      '1L PVC reservoir bag pre-inflates on oxygen flow',
      'One-way inspiratory and dual exhalation valves',
      'Delivers 90–95% FiO₂ at 10–15 L/min',
      'Anatomical mask body with flexible flap seal',
      'Kink-resistant 210cm connecting tube',
    ],
    variants: [
      { size: 'Adult' },
      { size: 'Paediatric' },
    ],
    certifications: ['ce-mdr', 'iso-13485'],
    tags: ['NRB', 'high-flow', 'emergency'],
  },

  // BLADES & SCALPELS
  {
    slug: 'surgical-blade-stainless',
    name: 'Sterile Stainless Steel Surgical Blades',
    categorySlug: 'blades-scalpels',
    shortDescription: 'High-carbon stainless surgical blades — ISO 7153-1 compliant, individual foil packs',
    fullDescription:
      'Precision-honed high-carbon stainless steel blades manufactured to ISO 7153-1. Triple-tempered edge retains sharpness through complete procedure.',
    features: [
      'High-carbon stainless steel — Rockwell hardness >58',
      'Triple-tempered cutting edge',
      'Individual blister foil EO-sterile pack',
      'Compatible with Disposafe handles and Swann-Morton handles',
      'All standard blade sizes: No. 10 to No. 25',
    ],
    variants: [
      { size: 'No. 10' }, { size: 'No. 11' }, { size: 'No. 12' },
      { size: 'No. 15' }, { size: 'No. 20' }, { size: 'No. 21' }, { size: 'No. 22' }, { size: 'No. 23' }, { size: 'No. 24' }, { size: 'No. 25' },
    ],
    certifications: ['ce-mdr', 'iso-13485', 'cdsco'],
    tags: ['blade', 'scalpel', 'stainless'],
  },
  {
    slug: 'safety-scalpel',
    name: 'Single-Use Safety Scalpel',
    categorySlug: 'blades-scalpels',
    shortDescription: 'Retractable-blade safety scalpel — eliminates blade-related sharps injuries',
    fullDescription:
      'Integrated single-use scalpel with passive retraction shield. Blade retracts automatically on release of thumb slide — one-handed operation only.',
    features: [
      'Passive retraction — no deliberate activation required',
      'Thumb-slide forward to expose blade',
      'Ergonomic non-slip polypropylene handle',
      'Audible click confirms locked retracted state',
      'Available in standard blade profiles',
      'Compliant with EU Sharps Directive 2010/32/EU',
    ],
    variants: [
      { size: 'No. 10 blade' },
      { size: 'No. 11 blade' },
      { size: 'No. 15 blade' },
      { size: 'No. 22 blade' },
    ],
    certifications: ['fda-510k', 'ce-mdr', 'iso-13485'],
    tags: ['safety scalpel', 'retractable', 'sharps safety'],
  },

  // UROLOGY
  {
    slug: 'two-way-foley-catheter',
    name: 'Two-Way Foley Catheter — Silicone Coated',
    categorySlug: 'urology',
    shortDescription: '100% silicone-coated latex Foley catheter for short to medium-term urinary drainage',
    fullDescription:
      'Silicone-coated latex Foley catheter with symmetric balloon for optimal bladder drainage. Colour-coded Luer-lock valve. Available 2-way and 3-way designs.',
    features: [
      '100% silicone coating over natural latex core',
      'Symmetric balloon — even inflation prevents wall contact',
      'Colour-coded 2-way valve per Charrière (Fr) size',
      'Smooth rounded tip — minimises urethral trauma',
      'Open distal tip and two lateral drainage eyes',
      'Available plain tip and tiemann (coude) tip',
    ],
    variants: [
      { size: '8 Fr — 3mL balloon' }, { size: '10 Fr — 3mL balloon' }, { size: '12 Fr — 5mL balloon' },
      { size: '14 Fr — 5mL balloon' }, { size: '16 Fr — 10mL balloon' }, { size: '18 Fr — 10mL balloon' },
      { size: '20 Fr — 30mL balloon' }, { size: '22 Fr — 30mL balloon' },
    ],
    certifications: ['ce-mdr', 'iso-13485', 'cdsco'],
    tags: ['Foley', 'catheter', 'urinary'],
  },
  {
    slug: 'urine-drainage-bag',
    name: 'Sterile Urine Drainage Bag — 2L',
    categorySlug: 'urology',
    shortDescription: 'Anti-reflux 2L drainage bag with T-tap drain valve and hanger',
    fullDescription:
      '2L urine drainage bag with anti-reflux valve, T-tap drainable outlet, and hanging hook. Transparent graduated bag allows visual monitoring without disconnection.',
    features: [
      'Anti-reflux chamber prevents backflow contamination',
      'Transparent PVC graduated in 100mL increments',
      'T-tap and port outlet for non-touch drainage',
      'Drip chamber for output monitoring',
      '90cm connecting tube with clamp',
      'Bed-hanger and leg-bag straps included',
    ],
    variants: [
      { size: '2L standard' },
      { size: '2L with measuring chamber' },
      { size: '500mL leg bag' },
    ],
    certifications: ['ce-mdr', 'iso-13485', 'cdsco'],
    tags: ['drainage bag', 'urinary', 'urology'],
  },

  // RENAL
  {
    slug: 'av-fistula-needle',
    name: 'AV Fistula Needle — Haemodialysis',
    categorySlug: 'renal',
    shortDescription: 'High-flow AV fistula needle for arteriovenous access in haemodialysis',
    fullDescription:
      'Thin-wall stainless steel fistula needle with PVC tubing and Luer-lock connector. Wings enable single-hand insertion with positive locking. Blood line compatible.',
    features: [
      'Thin-wall tri-bevel needle — reduces vessel trauma',
      'Flexible PVC wings for controlled insertion',
      'PVC tubing with Luer-lock female connector',
      'Inline slide clamp for flow control',
      'Available arterial (A) and venous (V) configurations',
      'Colour-coded: red = arterial, blue = venous',
    ],
    variants: [
      { size: '15G Arterial', gauge: '15' }, { size: '16G Arterial', gauge: '16' },
      { size: '15G Venous', gauge: '15' }, { size: '16G Venous', gauge: '16' },
      { size: '17G Arterial', gauge: '17' },
    ],
    certifications: ['ce-mdr', 'iso-13485'],
    tags: ['AV fistula', 'haemodialysis', 'renal'],
  },

  // GASTROENTEROLOGY
  {
    slug: 'nasogastric-tube',
    name: 'Nasogastric Tube — PVC',
    categorySlug: 'gastroenterology',
    shortDescription: 'Radiopaque PVC NG tube for nasogastric feeding, lavage, and aspiration',
    fullDescription:
      'Clear medical-grade PVC nasogastric tube with continuous radiopaque stripe for X-ray position verification. Smooth rounded distal tip with multiple side eyes.',
    features: [
      'Continuous radiopaque stripe — X-ray position verification',
      'Multiple distal side eyes for unobstructed drainage',
      'Rounded distal tip — minimises nasal trauma',
      'Colour-coded funnel connector per size',
      'pH test strip included — confirms gastric placement',
      'Centimetre graduated markings from 40–70cm',
    ],
    variants: [
      { size: '6 Fr' }, { size: '8 Fr' }, { size: '10 Fr' },
      { size: '12 Fr' }, { size: '14 Fr' }, { size: '16 Fr' }, { size: '18 Fr' },
    ],
    certifications: ['ce-mdr', 'iso-13485', 'cdsco'],
    tags: ['NG tube', 'feeding', 'gastroenterology'],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter((p) => p.categorySlug === categorySlug);
}

export function getFeaturedProduct(): Product | undefined {
  return products.find((p) => p.isFeatured);
}
