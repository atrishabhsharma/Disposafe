import type { Metadata } from 'next';
import { certifications } from '@/lib/data/certifications';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { CTABand } from '@/components/sections/CTABand';

export const metadata: Metadata = {
  title: 'Certifications — ISO 13485 · FDA 510(k) · CE Marked',
  description:
    'Full list of Disposafe certifications, regulatory approvals, and quality system documentation. ISO 13485, FDA 510(k), CE MDR, CDSCO.',
};

export default function CertificationsPage() {
  return (
    <div className="pt-32 min-h-screen">
      {/* Hero */}
      <section className="py-20 border-b border-white/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <SectionHeader
              label="Compliance & Quality"
              title="Certifications & Regulatory Approvals"
              subtitle="Every market requires a different regulatory path. Disposafe has invested in the certifications that matter — so our partners can import, distribute, and sell with confidence in any regulated market."
              titleClass="text-4xl sm:text-5xl"
            />
          </div>
        </div>
      </section>

      {/* Certification cards */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {certifications.map((cert) => (
            <div
              key={cert.id}
              className="p-8 rounded-[12px] bg-surface border border-gold/20 hover:border-gold/50 transition-all duration-300 flex flex-col gap-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-[12px] bg-gold/10 border border-gold/30 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                    </svg>
                  </div>
                  <div>
                    <h2 className="font-heading font-bold text-lg" style={{color:"#060E1A"}}>{cert.name}</h2>
                    <p className="text-muted text-sm mt-0.5">{cert.issuingBody}</p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-primary/20 border border-primary/30 text-accent text-xs font-medium whitespace-nowrap">
                  Active
                </span>
              </div>

              <p className="text-sm leading-relaxed" style={{color:"#52707F"}}>{cert.description}</p>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-muted text-xs mb-1">Certificate No.</p>
                  <p className="text-sm font-mono" style={{color:"#0B1C2E"}}>{cert.certificateNumber}</p>
                </div>
                <div>
                  <p className="text-muted text-xs mb-1">Valid Until</p>
                  <p className="text-sm" style={{color:"#0B1C2E"}}>{new Date(cert.validUntil).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-white/8">
                <p className="text-muted text-xs mb-2 uppercase tracking-wider font-medium">Scope</p>
                <p className="text-sm" style={{color:"#7A95AA"}}>{cert.scope}</p>
              </div>

              {cert.hasPdf && (
                <span className="inline-flex items-center gap-2 text-accent text-sm font-medium">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Certificate PDF — Available on request
                </span>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ISO 13485 explainer */}
      <section id="quality" className="py-20 bg-surface/30 border-y border-white/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <SectionHeader
              label="Quality System"
              title="What ISO 13485 Means for Buyers"
              titleClass="text-3xl sm:text-4xl"
            />
            <div className="mt-8 space-y-5">
              {[
                { q: 'What is ISO 13485?', a: 'ISO 13485 is the international standard that specifies requirements for a quality management system specific to the medical device industry. It goes beyond ISO 9001 by adding requirements for regulatory compliance, risk management, and post-market surveillance.' },
                { q: 'Why does it matter to importers and distributors?', a: 'An ISO 13485-certified manufacturer has demonstrated — to an independent third-party auditor — that their design, production, and post-market processes meet internationally recognised standards. This reduces your supplier qualification burden and simplifies your own regulatory submissions.' },
                { q: 'How often is Disposafe audited?', a: 'We undergo annual surveillance audits by Bureau Veritas Certification, and a full recertification audit every three years. We also conduct quarterly internal audits against the same standard.' },
                { q: 'Can we see the certificate?', a: 'Yes. Our current ISO 13485:2016 certificate is available for download above. We can also provide scoped declarations of conformity for specific product lines on request.' },
              ].map((item) => (
                <div key={item.q} className="p-6 rounded-[12px] bg-surface border border-white/10">
                  <h4 className="font-heading font-semibold text-sm mb-2" style={{color:"#060E1A"}}>{item.q}</h4>
                  <p className="text-muted text-sm leading-relaxed">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTABand />
    </div>
  );
}
