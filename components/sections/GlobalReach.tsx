'use client';

import { Globe } from '@/components/ui/cobe-globe';

// Disposafe's 40+ active export markets
const exportMarkers = [
  { id: 'ae', location: [25.2, 55.3] as [number, number], label: 'UAE' },
  { id: 'sa', location: [23.9, 45.1] as [number, number], label: 'Saudi Arabia' },
  { id: 'kw', location: [29.3, 47.5] as [number, number], label: 'Kuwait' },
  { id: 'qa', location: [25.3, 51.2] as [number, number], label: 'Qatar' },
  { id: 'om', location: [21.5, 57.6] as [number, number], label: 'Oman' },
  { id: 'jo', location: [30.6, 36.2] as [number, number], label: 'Jordan' },
  { id: 'iq', location: [33.2, 43.7] as [number, number], label: 'Iraq' },
  { id: 'eg', location: [26.8, 30.8] as [number, number], label: 'Egypt' },
  { id: 'tr', location: [38.9, 35.2] as [number, number], label: 'Turkey' },
  { id: 'de', location: [51.2, 10.4] as [number, number], label: 'Germany' },
  { id: 'gb', location: [55.4, -3.4] as [number, number], label: 'UK' },
  { id: 'fr', location: [46.2, 2.2] as [number, number], label: 'France' },
  { id: 'it', location: [41.9, 12.6] as [number, number], label: 'Italy' },
  { id: 'nl', location: [52.1, 5.3] as [number, number], label: 'Netherlands' },
  { id: 'ng', location: [9.1, 8.7] as [number, number], label: 'Nigeria' },
  { id: 'ke', location: [-0.02, 37.9] as [number, number], label: 'Kenya' },
  { id: 'et', location: [9.1, 40.5] as [number, number], label: 'Ethiopia' },
  { id: 'gh', location: [7.9, -1.0] as [number, number], label: 'Ghana' },
  { id: 'za', location: [-29.0, 25.1] as [number, number], label: 'South Africa' },
  { id: 'tz', location: [-6.4, 34.9] as [number, number], label: 'Tanzania' },
  { id: 'bd', location: [23.7, 90.4] as [number, number], label: 'Bangladesh' },
  { id: 'lk', location: [7.9, 80.7] as [number, number], label: 'Sri Lanka' },
  { id: 'vn', location: [14.1, 108.3] as [number, number], label: 'Vietnam' },
  { id: 'ph', location: [12.9, 121.8] as [number, number], label: 'Philippines' },
  { id: 'in', location: [20.6, 78.9] as [number, number], label: 'India' },
  { id: 'us', location: [37.1, -95.7] as [number, number], label: 'USA' },
  { id: 'br', location: [-14.2, -51.9] as [number, number], label: 'Brazil' },
];

const regions = [
  { name: 'Middle East & GCC', count: 12 },
  { name: 'European Union', count: 8 },
  { name: 'Africa', count: 10 },
  { name: 'South & SE Asia', count: 6 },
  { name: 'Americas', count: 4 },
];

export function GlobalReach() {
  return (
    <section className="bg-white" style={{ borderTop: '1px solid rgba(11,28,46,0.08)', borderBottom: '1px solid rgba(11,28,46,0.08)' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-28">

        <div className="grid lg:grid-cols-[1fr_480px] gap-16 items-center">
          {/* Left: copy */}
          <div className="flex flex-col gap-8">
            <div>
              <span style={{ fontFamily: 'monospace', fontSize: '10px', fontWeight: 700, letterSpacing: '0.18em', color: '#0A7EA4', textTransform: 'uppercase', display: 'block', marginBottom: '12px' }}>
                Global Footprint
              </span>
              <h2 className="font-heading font-extrabold leading-[0.95]" style={{ fontSize: 'clamp(36px, 4vw, 60px)', color: '#060E1A', letterSpacing: '-0.01em' }}>
                Trusted Across<br />
                <span style={{ WebkitTextStroke: '1.5px #0A7EA4', color: 'transparent' }}>40+ Countries</span>
              </h2>
            </div>

            <p style={{ fontSize: '15px', lineHeight: 1.7, color: '#4A6475', maxWidth: '420px' }}>
              From the Gulf to the EU, from Sub-Saharan Africa to Southeast Asia — Disposafe products are in clinical use across 6 continents.
            </p>

            {/* Region breakdown */}
            <div className="flex flex-col gap-0" style={{ borderTop: '1px solid rgba(11,28,46,0.07)' }}>
              {regions.map((r, i) => (
                <div key={r.name} className="flex items-center justify-between py-3"
                  style={{ borderBottom: '1px solid rgba(11,28,46,0.07)' }}>
                  <div className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: '#0A7EA4' }} />
                    <span style={{ fontSize: '13px', color: '#0B1C2E', fontWeight: 500 }}>{r.name}</span>
                  </div>
                  <span style={{ fontSize: '11px', fontFamily: 'monospace', color: '#7A95AA', fontWeight: 600 }}>
                    {r.count} countries
                  </span>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <span className="animate-blink w-2 h-2 rounded-full" style={{ background: '#0A7EA4' }} />
              <span style={{ fontSize: '12px', fontFamily: 'monospace', color: '#52707F', letterSpacing: '0.05em' }}>
                {exportMarkers.length}+ ACTIVE MARKETS · LIVE PRODUCTION
              </span>
            </div>
          </div>

          {/* Right: interactive globe */}
          <div className="flex items-center justify-center">
            <Globe
              markers={exportMarkers}
              className="w-full max-w-[480px]"
              markerColor={[0.04, 0.49, 0.64]}
              baseColor={[0.93, 0.96, 0.98]}
              glowColor={[0.65, 0.84, 0.92]}
              dark={0}
              mapBrightness={9}
              markerSize={0.04}
              speed={0.004}
              theta={0.2}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
