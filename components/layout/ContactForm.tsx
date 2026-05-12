'use client';

import { useState } from 'react';
import { categories } from '@/lib/data/categories';

interface ContactFormProps {
  variant?: 'contact' | 'oem' | 'catalogue';
}

const inputCls = "w-full rounded-[6px] px-3 py-2.5 text-sm transition-colors outline-none";
const inputStyle = {
  background: '#FFFFFF',
  border: '1px solid rgba(11,28,46,0.18)',
  color: '#0B1C2E',
};
const inputFocusStyle = {
  border: '1px solid #0A7EA4',
  boxShadow: '0 0 0 3px rgba(10,126,164,0.1)',
};

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold tracking-wide" style={{ color: '#52707F' }}>{label}</label>
      {children}
    </div>
  );
}

export function ContactForm({ variant = 'contact' }: ContactFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const getStyle = (name: string) =>
    ({ ...inputStyle, ...(focused === name ? inputFocusStyle : {}) });

  if (submitted) {
    return (
      <div className="p-8 rounded-[12px] text-center flex flex-col items-center gap-4"
        style={{ background: '#F0F9FF', border: '1px solid rgba(10,126,164,0.25)' }}>
        <div className="w-14 h-14 rounded-full flex items-center justify-center"
          style={{ background: 'rgba(10,126,164,0.1)', border: '1px solid rgba(10,126,164,0.3)' }}>
          <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="#0A7EA4">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-heading font-bold text-xl" style={{ color: '#0B1C2E' }}>Message Received</h3>
        <p className="text-sm" style={{ color: '#52707F' }}>
          We&apos;ll respond within 24 business hours. Our export team will be in touch shortly.
        </p>
        <button onClick={() => setSubmitted(false)} className="text-sm font-medium hover:underline" style={{ color: '#0A7EA4' }}>
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="p-8 rounded-[12px] flex flex-col gap-5"
      style={{ background: '#FFFFFF', border: '1px solid rgba(11,28,46,0.1)', boxShadow: '0 2px 16px rgba(11,28,46,0.06)' }}>

      <h3 className="font-heading font-bold text-lg" style={{ color: '#0B1C2E' }}>
        {variant === 'oem' ? 'OEM Enquiry' : variant === 'catalogue' ? 'Download Catalogue' : 'Send a Message'}
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Full Name *">
          <input required type="text" placeholder="Dr. Sarah Al-Rashid"
            className={inputCls}
            style={getStyle('name')}
            onFocus={() => setFocused('name')}
            onBlur={() => setFocused(null)} />
        </Field>
        <Field label="Company *">
          <input required type="text" placeholder="Healthcare Distribution LLC"
            className={inputCls}
            style={getStyle('company')}
            onFocus={() => setFocused('company')}
            onBlur={() => setFocused(null)} />
        </Field>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Email Address *">
          <input required type="email" placeholder="sarah@company.ae"
            className={inputCls}
            style={getStyle('email')}
            onFocus={() => setFocused('email')}
            onBlur={() => setFocused(null)} />
        </Field>
        <Field label="Country *">
          <input required type="text" placeholder="United Arab Emirates"
            className={inputCls}
            style={getStyle('country')}
            onFocus={() => setFocused('country')}
            onBlur={() => setFocused(null)} />
        </Field>
      </div>

      {variant !== 'catalogue' && (
        <Field label="Product Interest">
          <select className={inputCls}
            style={getStyle('product')}
            onFocus={() => setFocused('product')}
            onBlur={() => setFocused(null)}>
            <option value="">Select a category...</option>
            {categories.map((c) => (
              <option key={c.slug} value={c.slug}>{c.name}</option>
            ))}
            {variant === 'oem' && <option value="custom">Custom / New Product Development</option>}
          </select>
        </Field>
      )}

      <Field label="Message *">
        <textarea
          required
          rows={4}
          placeholder={
            variant === 'oem'
              ? 'Describe your OEM requirements — product type, volume, target markets, timeline...'
              : 'How can we help? Please include product requirements, quantities, and target markets.'
          }
          className={`${inputCls} resize-none`}
          style={getStyle('message')}
          onFocus={() => setFocused('message')}
          onBlur={() => setFocused(null)}
        />
      </Field>

      <button type="submit"
        className="w-full py-3 rounded-[6px] text-sm font-semibold text-white transition-all active:scale-[0.98]"
        style={{ background: 'linear-gradient(135deg, #0A7EA4, #0E9CC8)', boxShadow: '0 2px 12px rgba(10,126,164,0.3)' }}>
        {variant === 'oem' ? 'Submit OEM Enquiry →' : variant === 'catalogue' ? 'Request Download →' : 'Send Message →'}
      </button>

      <p className="text-xs text-center" style={{ color: '#7A95AA' }}>
        We respond within 24 business hours. Your information is confidential.
      </p>
    </form>
  );
}
