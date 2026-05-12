'use client';

import { useState } from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { categories } from '@/lib/data/categories';

function CatalogueForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="p-8 rounded-[12px] text-center flex flex-col items-center gap-4" style={{background:"#F0F9FF",border:"1px solid rgba(10,126,164,0.25)"}}>
        <div className="w-16 h-16 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center">
          <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-heading font-bold text-xl" style={{color:"#060E1A"}}>Ready to Download</h3>
        <p className="text-muted text-sm">Your full product catalogue is ready. This includes all product lines, specifications, and technical data.</p>
        <a
          href="#"
          onClick={(e) => e.preventDefault()}
          className="flex items-center gap-2 bg-primary hover:bg-accent text-white px-8 py-3 rounded-[8px] text-sm font-semibold transition-colors"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Download Full Catalogue (PDF)
        </a>
        <button onClick={() => setSubmitted(false)} className="text-muted text-sm hover:text-primary transition-colors">Request a different format</button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
      className="p-8 rounded-[12px] flex flex-col gap-5" style={{background:"#FFFFFF",border:"1px solid rgba(11,28,46,0.1)"}}
    >
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-muted text-xs font-medium">Full Name *</label>
          <input required type="text" placeholder="Your name" className="rounded-[8px] px-3 py-2.5 text-sm focus:outline-none transition-colors" style={{background:"#FFFFFF",border:"1px solid rgba(11,28,46,0.18)",color:"#0B1C2E"}} />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-muted text-xs font-medium">Company *</label>
          <input required type="text" placeholder="Your organisation" className="rounded-[8px] px-3 py-2.5 text-sm focus:outline-none transition-colors" style={{background:"#FFFFFF",border:"1px solid rgba(11,28,46,0.18)",color:"#0B1C2E"}} />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-muted text-xs font-medium">Email Address *</label>
          <input required type="email" placeholder="you@company.com" className="rounded-[8px] px-3 py-2.5 text-sm focus:outline-none transition-colors" style={{background:"#FFFFFF",border:"1px solid rgba(11,28,46,0.18)",color:"#0B1C2E"}} />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-muted text-xs font-medium">Country *</label>
          <input required type="text" placeholder="Your country" className="rounded-[8px] px-3 py-2.5 text-sm focus:outline-none transition-colors" style={{background:"#FFFFFF",border:"1px solid rgba(11,28,46,0.18)",color:"#0B1C2E"}} />
        </div>
      </div>
      <button
        type="submit"
        className="w-full bg-primary hover:bg-accent text-white py-3 rounded-[8px] text-sm font-semibold transition-colors"
      >
        Access Full Catalogue →
      </button>
      <p className="text-muted text-xs text-center">No spam. Your data is not shared with third parties.</p>
    </form>
  );
}

export default function CataloguePage() {
  return (
    <div className="pt-32 min-h-screen">
      {/* Hero */}
      <section className="py-20" style={{borderBottom:"1px solid rgba(11,28,46,0.08)"}}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <SectionHeader
                label="Resources"
                title="Download the Disposafe Product Catalogue"
                subtitle="Our full catalogue covers 200+ product SKUs across 8 clinical categories — with specifications, variant tables, and regulatory status for each product line."
                titleClass="text-4xl sm:text-5xl"
              />
              <div className="mt-8 space-y-3">
                {['200+ Product SKUs with full specifications', 'Variant tables — gauges, sizes, and colour codes', 'Applicable certifications per product line', 'OEM and private label capability notes', 'Regulatory status by market'].map((f) => (
                  <div key={f} className="flex items-center gap-2.5 text-sm" style={{color:"#52707F"}}>
                    <svg className="w-4 h-4 text-accent flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {f}
                  </div>
                ))}
              </div>
            </div>
            <CatalogueForm />
          </div>
        </div>
      </section>

      {/* Category catalogues */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Category Brochures"
          title="Download by Product Category"
          subtitle="Prefer a focused brochure? Download category-specific product datasheets for your procurement team."
          titleClass="text-3xl sm:text-4xl"
        />
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map((cat) => (
            <div key={cat.slug} className="p-5 rounded-[12px] hover:border-primary/40 transition-all duration-300 flex flex-col gap-3" style={{background:"#FFFFFF",border:"1px solid rgba(11,28,46,0.1)"}}>
              <h4 className="font-heading font-semibold text-sm" style={{color:"#0B1C2E"}}>{cat.name}</h4>
              <p className="text-muted text-xs flex-1">{cat.productCount}+ products covered</p>
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                className="flex items-center gap-1.5 text-accent text-xs font-medium hover:gap-2 transition-all"
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Download PDF
              </a>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
