'use client';

import Link from 'next/link';

const certs = [
  { id: 'fda', name: 'US FDA 510(k)', body: 'Food & Drug Administration', scope: 'Class II Devices' },
  { id: 'ce', name: 'CE Mark — EU MDR', body: 'TÜV SÜD (NB 0123)', scope: 'Class I, IIa, IIb' },
  { id: 'iso', name: 'ISO 13485:2016', body: 'Bureau Veritas', scope: 'Full QMS Scope' },
  { id: 'cdsco', name: 'CDSCO Approved', body: 'Govt. of India', scope: 'Class A, B, C' },
];

export function CertBand() {
  return (
    <section className="bg-white" style={{ borderBottom: '1px solid rgba(6,14,26,0.07)' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">

        <div className="flex items-center justify-between mb-10" style={{ borderBottom: '1px solid rgba(6,14,26,0.07)', paddingBottom: '20px' }}>
          <span style={{ fontSize: '10px', fontFamily: 'monospace', fontWeight: 700, letterSpacing: '0.18em', color: '#0A7EA4', textTransform: 'uppercase' }}>
            Regulatory Compliance
          </span>
          <Link href="/certifications"
            style={{ fontSize: '11px', fontFamily: 'monospace', color: '#7A95AA', letterSpacing: '0.08em' }}>
            FULL DETAILS →
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-0">
          {certs.map((c, i) => (
            <div
              key={c.id}
              className="flex flex-col gap-3 py-6 px-6"
              style={{
                borderRight: i < 3 ? '1px solid rgba(6,14,26,0.07)' : 'none',
                borderLeft: i === 0 ? 'none' : undefined,
              }}
            >
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(196,147,48,0.12)', border: '1px solid rgba(196,147,48,0.3)' }}>
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#B8820E" strokeWidth={2.5}>
                    <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span className="font-heading font-bold" style={{ fontSize: '13px', color: '#060E1A' }}>{c.name}</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span style={{ fontSize: '11px', color: '#52707F' }}>{c.body}</span>
                <span style={{ fontSize: '10px', fontFamily: 'monospace', color: '#9BB5C5' }}>{c.scope}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
