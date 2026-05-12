'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useEnquiry } from '@/lib/context/enquiry-context';

export function EnquiryFloatingButton() {
  const [open, setOpen] = useState(false);
  const { items, removeItem } = useEnquiry();

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2 bg-primary hover:bg-accent text-white px-4 py-3 rounded-full shadow-[0_4px_24px_rgba(10,126,164,0.5)] transition-all duration-200 active:scale-95 group"
        aria-label="Open enquiry list"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
        <span className="text-sm font-medium">Enquiry List</span>
        {items.length > 0 && (
          <span className="ml-0.5 w-5 h-5 rounded-full bg-white text-primary text-xs font-bold flex items-center justify-center">
            {items.length}
          </span>
        )}
      </button>

      {/* Slide-over panel */}
      {open && (
        <>
          <div className="fixed inset-0 z-40 bg-black/50" onClick={() => setOpen(false)} />
          <div className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-sm flex flex-col shadow-[0_0_60px_rgba(0,0,0,0.2)]" style={{background:'#FFFFFF', borderLeft:'1px solid rgba(11,28,46,0.1)'}}>
            <div className="flex items-center justify-between p-5" style={{borderBottom:'1px solid rgba(11,28,46,0.08)'}}>
              <h3 className="font-heading font-semibold" style={{color:'#0B1C2E'}}>Enquiry List</h3>
              <button onClick={() => setOpen(false)} className="text-xl leading-none transition-colors" style={{color:'#52707F'}}>×</button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              {items.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-sm" style={{color:'#52707F'}}>No products added yet.</p>
                  <Link href="/products" className="text-sm hover:underline mt-2 block" style={{color:'#0A7EA4'}}>Browse Products →</Link>
                </div>
              ) : (
                <ul className="space-y-3">
                  {items.map((item) => (
                    <li key={item.slug} className="flex items-start justify-between gap-3 p-3 rounded-[8px]" style={{background:'#F5F9FC', border:'1px solid rgba(11,28,46,0.08)'}}>
                      <div>
                        <p className="text-sm font-medium" style={{color:'#0B1C2E'}}>{item.name}</p>
                        <p className="text-xs mt-0.5" style={{color:'#7A95AA'}}>{item.categorySlug}</p>
                      </div>
                      <button onClick={() => removeItem(item.slug)} className="text-sm transition-colors flex-shrink-0 hover:text-red-500" style={{color:'#7A95AA'}}>×</button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            {items.length > 0 && (
              <div className="p-4" style={{borderTop:'1px solid rgba(11,28,46,0.08)'}}>
                <Link
                  href="/contact"
                  className="flex items-center justify-center gap-2 w-full bg-primary hover:bg-accent text-white py-3 rounded-[8px] text-sm font-semibold transition-colors"
                  onClick={() => setOpen(false)}
                >
                  Submit Enquiry →
                </Link>
              </div>
            )}
          </div>
        </>
      )}
    </>
  );
}
