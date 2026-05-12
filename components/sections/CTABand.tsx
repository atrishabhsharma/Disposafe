import { Button } from '@/components/ui/Button';

export function CTABand() {
  return (
    <section style={{ background: '#060E1A', borderTop: '1px solid rgba(10,126,164,0.15)' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
        <div className="grid lg:grid-cols-[1fr_auto] gap-10 items-center">
          <div className="flex flex-col gap-4">
            <span style={{ fontSize: '10px', fontFamily: 'monospace', fontWeight: 700, letterSpacing: '0.18em', color: '#12B3D8', textTransform: 'uppercase' }}>
              Global Partnerships
            </span>
            <h2 className="font-heading font-extrabold leading-[0.95] tracking-[-0.01em]" style={{
              fontSize: 'clamp(40px, 5vw, 64px)',
              color: '#FFFFFF',
            }}>
              Ready to Partner<br />with Disposafe?
            </h2>
            <p style={{ fontSize: '15px', color: '#6B8A9E', lineHeight: 1.6, maxWidth: '480px' }}>
              Supply agreements, OEM manufacturing, or product catalogue — our export team responds within 24 business hours.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
            <Button variant="primary" size="lg" href="/contact">Request a Quote →</Button>
            <Button variant="white-outline" size="lg" href="/catalogue">Download Catalogue</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
