'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/Button';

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
  { label: 'About Disposafe', href: '/company' },
  { label: 'Certifications', href: '/certifications' },
  { label: 'Manufacturing', href: '/company#manufacturing' },
  { label: 'Leadership', href: '/company#leadership' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productOpen, setProductOpen] = useState(false);
  const [companyOpen, setCompanyOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setProductOpen(false);
    setCompanyOpen(false);
  }, [pathname]);

  return (
    <nav
      className={`w-full z-40 transition-all duration-300 ${
        scrolled ? 'backdrop-blur-xl border-b' : 'bg-white/90 backdrop-blur-sm border-b'
      }`}
      style={{
        borderColor: scrolled ? 'rgba(11,28,46,0.1)' : 'rgba(11,28,46,0.08)',
        background: scrolled ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.85)',
        boxShadow: scrolled ? '0 1px 20px rgba(11,28,46,0.08)' : 'none',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-0 group">
            <div className="relative flex items-center">
              {/* Mark SVG — on dark bg: navy piece gets a brightness boost */}
              <Image
                src="/logo-mark.svg"
                alt="Disposafe mark"
                width={36}
                height={36}
                className="mr-2.5"
                style={{ filter: 'none' }}
                priority
              />
              <span className="font-heading font-extrabold text-lg tracking-tight leading-none">
                <span style={{ color: '#0B1C2E' }}>Dispo</span>
                <span style={{ color: '#2596D0' }}>safe</span>
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {/* Products Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setProductOpen(true)}
              onMouseLeave={() => setProductOpen(false)}
            >
              <button className="flex items-center gap-1 px-3 py-2 text-sm transition-colors rounded-md" style={{ color: '#3A5568' }}>
                Products
                <svg className={`w-3.5 h-3.5 transition-transform ${productOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {productOpen && (
                <div className="absolute top-full left-0 mt-2 w-56 rounded-[4px] overflow-hidden" style={{ background: '#FFFFFF', border: '1px solid rgba(11,28,46,0.1)', boxShadow: '0 8px 32px rgba(11,28,46,0.12)' }}>
                  <div className="p-2">
                    <Link href="/products" className="block px-3 py-2 text-sm font-semibold rounded-lg mb-1" style={{ color: '#0A7EA4' }}>
                      All Products →
                    </Link>
                    {productLinks.map((l) => (
                      <Link
                        key={l.href}
                        href={l.href}
                        className="block px-3 py-2 text-sm rounded-lg transition-colors" style={{ color: '#3A5568' }}
                      >
                        {l.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Company Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setCompanyOpen(true)}
              onMouseLeave={() => setCompanyOpen(false)}
            >
              <button className="flex items-center gap-1 px-3 py-2 text-sm transition-colors rounded-md" style={{ color: '#3A5568' }}>
                Company
                <svg className={`w-3.5 h-3.5 transition-transform ${companyOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {companyOpen && (
                <div className="absolute top-full left-0 mt-2 w-48 rounded-[4px] overflow-hidden" style={{ background: '#FFFFFF', border: '1px solid rgba(11,28,46,0.1)', boxShadow: '0 8px 32px rgba(11,28,46,0.12)' }}>
                  <div className="p-2">
                    {companyLinks.map((l) => (
                      <Link
                        key={l.href}
                        href={l.href}
                        className="block px-3 py-2 text-sm rounded-lg transition-colors" style={{ color: '#3A5568' }}
                      >
                        {l.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link href="/oem" className="px-3 py-2 text-sm transition-colors rounded-md" style={{ color: '#3A5568' }}>
              OEM / Partners
            </Link>
            <Link href="/catalogue" className="px-3 py-2 text-sm transition-colors rounded-md" style={{ color: '#3A5568' }}>
              Resources
            </Link>
            <Link href="/contact" className="px-3 py-2 text-sm transition-colors rounded-md" style={{ color: '#3A5568' }}>
              Global
            </Link>
          </div>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center gap-2">
            <button className="p-2 transition-colors rounded-md" style={{ color: '#52707F' }} aria-label="Search">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
            <Button variant="outline" size="sm" href="/catalogue">
              Download Catalogue
            </Button>
            <Button variant="primary" size="sm" href="/contact">
              Request Quote →
            </Button>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-md" style={{ color: '#3A5568' }}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t" style={{ background: '#FFFFFF', borderColor: 'rgba(11,28,46,0.08)' }}>
          <div className="px-4 py-4 space-y-1">
            <Link href="/products" className="block px-3 py-2.5 text-sm rounded-lg" style={{ color: '#3A5568' }}>All Products</Link>
            <Link href="/company" className="block px-3 py-2.5 text-sm rounded-lg" style={{ color: '#3A5568' }}>Company</Link>
            <Link href="/certifications" className="block px-3 py-2.5 text-sm rounded-lg" style={{ color: '#3A5568' }}>Certifications</Link>
            <Link href="/oem" className="block px-3 py-2.5 text-sm rounded-lg" style={{ color: '#3A5568' }}>OEM / Partners</Link>
            <Link href="/contact" className="block px-3 py-2.5 text-sm rounded-lg" style={{ color: '#3A5568' }}>Contact</Link>
            <div className="pt-2 flex flex-col gap-2">
              <Button variant="outline" href="/catalogue">Download Catalogue</Button>
              <Button variant="primary" href="/contact">Request Quote →</Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
