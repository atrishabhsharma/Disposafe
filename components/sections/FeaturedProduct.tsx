import Link from 'next/link';
import { Button } from '@/components/ui/Button';

const specs = [
  { label: 'Gauge Range', value: '14G — 26G' },
  { label: 'Material', value: 'Polyurethane / PTFE Coated' },
  { label: 'Mechanism', value: 'Passive Safety Retraction' },
  { label: 'Sterilisation', value: 'Ethylene Oxide (EO)' },
];

export function FeaturedProduct() {
  return (
    <section style={{ background: '#060E1A', borderTop: '1px solid rgba(10,126,164,0.2)', borderBottom: '1px solid rgba(10,126,164,0.2)' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-28">

        {/* Label */}
        <div className="flex items-center gap-3 mb-10">
          <span style={{ fontSize: '10px', fontFamily: 'monospace', fontWeight: 700, letterSpacing: '0.18em', color: '#12B3D8', textTransform: 'uppercase' }}>
            Featured Innovation
          </span>
          <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, rgba(18,179,216,0.4), transparent)' }} />
        </div>

        <div className="grid lg:grid-cols-[1fr_1px_400px] gap-12 items-start">
          {/* Left: big headline */}
          <div className="flex flex-col gap-8">
            <h2 className="font-heading font-extrabold leading-[0.9] tracking-[-0.015em]" style={{
              fontSize: 'clamp(48px, 6vw, 80px)',
              color: '#FFFFFF',
            }}>
              Disposeal+™<br />
              <span style={{
                WebkitTextStroke: '1.5px rgba(18,179,216,0.7)',
                color: 'transparent',
              }}>Blood Control</span><br />
              IV Cannula
            </h2>

            <p style={{ fontSize: '15px', lineHeight: 1.7, color: '#6B8A9E', maxWidth: '420px' }}>
              A passive safety IV cannula with integrated blood control septum. Eliminates blood exposure on needle withdrawal — protecting clinical staff, reducing post-insertion procedures.
            </p>

            <ul className="flex flex-col gap-2">
              {[
                'Zero blood flashback on needle withdrawal',
                'One-handed passive retraction with audible click',
                'Latex-free, DEHP-free polyurethane catheter',
              ].map((f) => (
                <li key={f} className="flex items-center gap-3" style={{ fontSize: '13px', color: '#9BB5C5' }}>
                  <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: '#12B3D8', flexShrink: 0, display: 'inline-block' }} />
                  {f}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3 pt-2">
              <Button variant="primary" href="/products/disposeal-blood-control-iv-cannula">View Product →</Button>
              <Button variant="white-outline" href="/contact">Request Sample</Button>
            </div>
          </div>

          {/* Divider */}
          <div className="hidden lg:block h-full w-px" style={{ background: 'rgba(10,126,164,0.2)' }} />

          {/* Right: spec table */}
          <div className="flex flex-col gap-6">
            {/* Cert marks */}
            <div className="flex flex-wrap gap-2">
              {['FDA 510(k)', 'CE Marked', 'ISO 13485', 'CDSCO'].map((c) => (
                <span key={c} style={{
                  fontSize: '10px', fontFamily: 'monospace', fontWeight: 700,
                  padding: '4px 9px', borderRadius: '2px',
                  background: 'rgba(196,147,48,0.1)', border: '1px solid rgba(196,147,48,0.3)',
                  color: '#D4A853', letterSpacing: '0.05em',
                }}>✓ {c}</span>
              ))}
            </div>

            {/* Gauges */}
            <div>
              <span style={{ fontSize: '10px', fontFamily: 'monospace', color: '#4A6475', letterSpacing: '0.12em', display: 'block', marginBottom: '10px' }}>
                AVAILABLE GAUGES
              </span>
              <div className="flex gap-2">
                {['14G', '16G', '18G', '20G', '22G', '24G'].map((g, i) => (
                  <div key={g} className="flex flex-col items-center gap-1.5">
                    <div style={{
                      width: '28px',
                      height: `${36 - i * 4}px`,
                      background: `rgba(10,126,164,${0.8 - i * 0.09})`,
                      borderRadius: '2px',
                    }} />
                    <span style={{ fontSize: '9px', fontFamily: 'monospace', color: '#4A6475' }}>{g}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Spec table */}
            <div style={{ borderTop: '1px solid rgba(10,126,164,0.15)' }}>
              {specs.map((s, i) => (
                <div key={s.label} className="flex items-center justify-between py-3" style={{ borderBottom: '1px solid rgba(10,126,164,0.1)' }}>
                  <span style={{ fontSize: '11px', fontFamily: 'monospace', color: '#4A6475', letterSpacing: '0.05em' }}>{s.label}</span>
                  <span style={{ fontSize: '12px', color: '#B0C4D0', fontWeight: 500 }}>{s.value}</span>
                </div>
              ))}
            </div>

            <Link href="/products/disposeal-blood-control-iv-cannula"
              style={{ fontSize: '11px', fontFamily: 'monospace', fontWeight: 700, color: '#12B3D8', letterSpacing: '0.08em', display: 'flex', alignItems: 'center', gap: '6px' }}>
              FULL SPECIFICATION SHEET →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
