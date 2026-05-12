import { SectionHeader } from '@/components/ui/SectionHeader';

const topMarkets = [
  { flag: '🇦🇪', name: 'UAE' }, { flag: '🇸🇦', name: 'Saudi Arabia' },
  { flag: '🇩🇪', name: 'Germany' }, { flag: '🇬🇧', name: 'United Kingdom' },
  { flag: '🇳🇬', name: 'Nigeria' }, { flag: '🇰🇪', name: 'Kenya' },
  { flag: '🇧🇩', name: 'Bangladesh' }, { flag: '🇸🇬', name: 'Singapore' },
  { flag: '🇧🇷', name: 'Brazil' }, { flag: '🇺🇸', name: 'United States' },
];

const regions = [
  { name: 'Middle East & GCC', count: '12 countries' },
  { name: 'European Union', count: '8 countries' },
  { name: 'Africa', count: '10 countries' },
  { name: 'South & SE Asia', count: '6 countries' },
  { name: 'Americas', count: '4 countries' },
];

export function GlobalReach() {
  return (
    <section className="py-20" style={{ background: '#F5F9FC', borderTop: '1px solid rgba(11,28,46,0.08)', borderBottom: '1px solid rgba(11,28,46,0.08)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <SectionHeader
            label="Global Footprint"
            title="Trusted Across 40+ Countries"
            subtitle="From the Gulf to the EU, from Sub-Saharan Africa to Southeast Asia — Disposafe products are in clinical use across 6 continents."
            align="center"
            titleClass="text-3xl sm:text-4xl"
          />
        </div>

        {/* Map placeholder */}
        <div className="rounded-[4px] overflow-hidden mb-10 p-8" style={{ background: '#EEF4FA', border: '1px solid rgba(11,28,46,0.08)' }}>
          <div className="aspect-[2/1] flex items-center justify-center flex-col gap-6">
            <div className="flex flex-wrap justify-center gap-3">
              {regions.map((r) => (
                <div key={r.name} className="flex items-center gap-2 px-4 py-2 rounded-full"
                  style={{ background: '#FFFFFF', border: '1px solid rgba(10,126,164,0.2)', boxShadow: '0 1px 4px rgba(11,28,46,0.06)' }}>
                  <span className="w-2 h-2 rounded-full" style={{ background: '#0A7EA4' }} />
                  <span className="text-xs font-medium" style={{ color: '#0B1C2E' }}>{r.name}</span>
                  <span className="text-xs" style={{ color: '#52707F' }}>{r.count}</span>
                </div>
              ))}
            </div>
            <svg viewBox="0 0 800 400" className="w-full max-w-2xl mx-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="80" y="120" width="140" height="100" rx="8" fill="rgba(10,126,164,0.12)" stroke="rgba(10,126,164,0.3)" strokeWidth="1"/>
              <rect x="310" y="80" width="80" height="120" rx="8" fill="rgba(10,126,164,0.15)" stroke="rgba(10,126,164,0.4)" strokeWidth="1"/>
              <rect x="420" y="100" width="60" height="90" rx="8" fill="rgba(18,179,216,0.15)" stroke="rgba(18,179,216,0.4)" strokeWidth="1"/>
              <rect x="500" y="120" width="40" height="80" rx="8" fill="rgba(10,126,164,0.12)" stroke="rgba(10,126,164,0.3)" strokeWidth="1"/>
              <rect x="270" y="200" width="120" height="100" rx="8" fill="rgba(10,126,164,0.12)" stroke="rgba(10,126,164,0.3)" strokeWidth="1"/>
              <rect x="560" y="100" width="80" height="80" rx="8" fill="rgba(18,179,216,0.12)" stroke="rgba(18,179,216,0.3)" strokeWidth="1"/>
              {[390,145,440,160,510,155,340,220,610,130,700,165,120,155].reduce<number[][]>((a, v, i) => { if (i % 2 === 0) a.push([v]); else a[a.length-1].push(v); return a; }, []).map(([x, y], i) => (
                <circle key={i} cx={x} cy={y} r="5" fill="#0A7EA4" opacity="0.8">
                  <animate attributeName="r" values="5;8;5" dur="3s" repeatCount="indefinite" begin={`${i * 0.5}s`}/>
                  <animate attributeName="opacity" values="0.8;0.3;0.8" dur="3s" repeatCount="indefinite" begin={`${i * 0.5}s`}/>
                </circle>
              ))}
            </svg>
          </div>
        </div>

        {/* Country chips */}
        <div className="flex flex-wrap justify-center gap-3">
          {topMarkets.map((m) => (
            <div key={m.name} className="flex items-center gap-2 px-4 py-2 rounded-full transition-colors"
              style={{ background: '#FFFFFF', border: '1px solid rgba(11,28,46,0.1)', boxShadow: '0 1px 3px rgba(11,28,46,0.05)' }}>
              <span className="text-base">{m.flag}</span>
              <span className="text-sm" style={{ color: '#0B1C2E' }}>{m.name}</span>
            </div>
          ))}
          <div className="flex items-center gap-2 px-4 py-2 rounded-full" style={{ background: 'rgba(10,126,164,0.08)', border: '1px solid rgba(10,126,164,0.25)' }}>
            <span className="text-sm font-medium" style={{ color: '#0A7EA4' }}>+ 30 more countries</span>
          </div>
        </div>
      </div>
    </section>
  );
}
