import Link from 'next/link';
import Image from 'next/image';

const productLinks = [
  { label: 'Vascular Access', href: '/products?category=vascular-access' },
  { label: 'Infusion Therapy', href: '/products?category=infusion-therapy' },
  { label: 'Surgery', href: '/products?category=surgery' },
  { label: 'Respiratory Care', href: '/products?category=respiratory-care' },
  { label: 'Blades & Scalpels', href: '/products?category=blades-scalpels' },
  { label: 'Urology', href: '/products?category=urology' },
  { label: 'Renal', href: '/products?category=renal' },
  { label: 'Gastroenterology', href: '/products?category=gastroenterology' },
];

const companyLinks = [
  { label: 'About Us', href: '/company' },
  { label: 'Certifications', href: '/certifications' },
  { label: 'OEM & Partners', href: '/oem' },
  { label: 'Quality Commitment', href: '/certifications#quality' },
  { label: 'Manufacturing', href: '/company#manufacturing' },
  { label: 'Leadership', href: '/company#leadership' },
];

const resourceLinks = [
  { label: 'Download Catalogue', href: '/catalogue' },
  { label: 'Request a Quote', href: '/contact' },
  { label: 'OEM Enquiry', href: '/oem#enquiry' },
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms of Use', href: '/terms' },
];

export function Footer() {
  return (
    <footer className="mt-auto" style={{ background: '#F5F9FC', borderTop: '1px solid rgba(11,28,46,0.1)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2.5">
              <Image src="/logo-mark.svg" alt="Disposafe mark" width={40} height={40} style={{ filter: 'none' }} />
              <span className="font-heading font-extrabold text-2xl tracking-tight">
                <span style={{ color: '#0B1C2E' }}>Dispo</span>
                <span style={{ color: '#2596D0' }}>safe</span>
              </span>
            </Link>
            <p className="text-muted text-sm leading-relaxed">
              Precision disposable medical devices manufactured in India, trusted by healthcare providers in 40+ countries worldwide.
            </p>
            <div className="flex flex-wrap gap-2 mt-1">
              <span className="px-2 py-0.5 text-[10px] font-medium rounded border border-gold/40 text-gold bg-gold/8">FDA 510(k)</span>
              <span className="px-2 py-0.5 text-[10px] font-medium rounded border border-gold/40 text-gold bg-gold/8">CE Marked</span>
              <span className="px-2 py-0.5 text-[10px] font-medium rounded border border-gold/40 text-gold bg-gold/8">ISO 13485</span>
            </div>
            <div className="flex gap-3 mt-1">
              <a href="#" aria-label="LinkedIn" className="transition-colors" style={{ color: '#52707F' }}>
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
              <a href="#" aria-label="Twitter" className="transition-colors" style={{ color: '#52707F' }}>
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-heading font-semibold text-sm mb-4 uppercase tracking-wider" style={{ color: '#0B1C2E' }}>Products</h4>
            <ul className="space-y-2.5">
              {productLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm transition-colors" style={{ color: '#52707F' }}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-heading font-semibold text-sm mb-4 uppercase tracking-wider" style={{ color: '#0B1C2E' }}>Company</h4>
            <ul className="space-y-2.5">
              {companyLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm transition-colors" style={{ color: '#52707F' }}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources & Contact */}
          <div>
            <h4 className="font-heading font-semibold text-sm mb-4 uppercase tracking-wider" style={{ color: '#0B1C2E' }}>Resources</h4>
            <ul className="space-y-2.5 mb-6">
              {resourceLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm transition-colors" style={{ color: '#52707F' }}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="space-y-1.5">
              <p className="text-xs" style={{ color: '#52707F' }}>Faridabad, Haryana 121001, India</p>
              <a href="mailto:export@disposafe.com" className="text-xs hover:underline block" style={{ color: '#0A7EA4' }}>export@disposafe.com</a>
              <a href="tel:+911294001234" className="text-xs transition-colors block" style={{ color: '#52707F' }}>+91-129-400-1234</a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div style={{ borderTop: '1px solid rgba(11,28,46,0.08)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs" style={{ color: '#52707F' }}>© 2026 Disposafe Health and Life Care Ltd. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="text-xs transition-colors" style={{ color: '#52707F' }}>Privacy Policy</Link>
            <Link href="/terms" className="text-xs transition-colors" style={{ color: '#52707F' }}>Terms of Use</Link>
            <Link href="/catalogue" className="text-xs transition-colors" style={{ color: '#52707F' }}>Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
