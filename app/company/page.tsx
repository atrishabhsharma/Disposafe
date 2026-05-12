import type { Metadata } from 'next';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { CTABand } from '@/components/sections/CTABand';
import { Button } from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'Company — About Disposafe',
  description:
    'Learn about Disposafe Health and Life Care Ltd — 40+ years of medical device manufacturing excellence from Faridabad, India.',
};

const milestones = [
  { year: '1984', title: 'Founded', desc: 'Disposafe established in Faridabad, Haryana as a manufacturer of basic disposable medical devices for the Indian domestic market.' },
  { year: '1995', title: 'First Export', desc: 'Began exporting to Middle East and African markets. First international distribution agreements signed with UAE and Kenya.' },
  { year: '2002', title: 'ISO Certification', desc: 'Achieved ISO 9001 quality management certification — foundation for later ISO 13485 medical device certification.' },
  { year: '2010', title: 'New Manufacturing Facility', desc: 'Commissioned state-of-the-art 40,000 sq.ft. Class 10,000 cleanroom facility in IMT Faridabad Industrial Estate.' },
  { year: '2018', title: 'US FDA 510(k) Clearance', desc: 'Received first US FDA 510(k) clearance for IV cannula and infusion product lines — opening the US and Americas markets.' },
  { year: '2021', title: 'CE Mark under EU MDR', desc: 'Transitioned full product portfolio to CE Mark under new EU MDR 2017/745 framework — among the first Indian manufacturers to do so.' },
  { year: '2024', title: '40+ Country Export Footprint', desc: 'Surpassed 40 active export markets. Launched Disposeal+™ Blood Control IV Cannula, Disposafe\'s first proprietary innovation.' },
];

const values = [
  { title: 'Clinical Precision', desc: 'Every product is engineered to exact tolerances. We run 100% in-process testing on critical dimensions — not statistical sampling.' },
  { title: 'Patient Safety First', desc: 'Safety mechanisms are designed in from concept, not added as an afterthought. Our Disposeal+™ line exemplifies this principle.' },
  { title: 'Sustainable Quality', desc: 'ISO 13485 isn\'t a trophy — it\'s how we operate daily. Our quality system is continuously audited, internally and by third parties.' },
  { title: 'Partner-First Thinking', desc: 'We build long-term supply relationships. Our teams work on regulatory submissions, custom specs, and labelling directly with distributors.' },
];

const facilitySpecs = [
  { label: 'Total Facility Area', value: '40,000 sq.ft.' },
  { label: 'Cleanroom Class', value: 'ISO Class 7 (10,000)' },
  { label: 'Annual Capacity', value: '500M+ units' },
  { label: 'QC Lab Area', value: '4,000 sq.ft.' },
  { label: 'Sterilisation', value: 'EO Sterilisation on-site' },
  { label: 'Regulatory Status', value: 'CDSCO · FDA · CE Registered' },
];

export default function CompanyPage() {
  return (
    <div className="pt-32 min-h-screen">
      {/* Hero */}
      <section className="relative py-20 border-b overflow-hidden" style={{borderColor:"rgba(11,28,46,0.1)"}}>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 rounded-full blur-[100px]" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <SectionHeader
              label="About Disposafe"
              title="Four Decades of Manufacturing Excellence"
              subtitle="Since 1984, Disposafe Health and Life Care Ltd has been building the infrastructure, processes, and culture required to manufacture disposable medical devices that clinicians trust and regulators approve — globally."
              titleClass="text-4xl sm:text-5xl"
            />
            <div className="flex flex-wrap gap-3 mt-8">
              <Button variant="primary" href="/contact">Partner with Us</Button>
              <Button variant="outline" href="/certifications">View Certifications</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Our Journey"
          title="Milestones That Define Us"
          titleClass="text-3xl sm:text-4xl"
        />
        <div className="mt-10 relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/60 via-primary/30 to-transparent" />
          <div className="space-y-8">
            {milestones.map((m, i) => (
              <div key={m.year} className={`relative flex gap-6 md:gap-0 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                {/* Dot */}
                <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-primary border-2 border-dark -translate-x-1.5 mt-1.5" />
                {/* Card */}
                <div className={`ml-10 md:ml-0 md:w-1/2 ${i % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                  <div className="p-5 rounded-[12px] rounded-xl transition-colors" style={{background:"#FFFFFF",border:"1px solid rgba(11,28,46,0.08)"}}>
                    <span className="text-accent text-xs font-bold tracking-widest">{m.year}</span>
                    <h3 className="font-heading font-semibold mt-1 mb-2" style={{color:"#0B1C2E"}}>{m.title}</h3>
                    <p className="text-sm leading-relaxed" style={{color:"#52707F"}}>{m.desc}</p>
                  </div>
                </div>
                <div className="hidden md:block md:w-1/2" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Manufacturing */}
      <section id="manufacturing" className="py-20 border-y" style={{background:"#F5F9FC",borderColor:"rgba(11,28,46,0.08)"}}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <SectionHeader
                label="Manufacturing"
                title="Built for Clinical-Grade Production"
                subtitle="Our Faridabad facility is purpose-built for medical device manufacture — not adapted from general industrial use. Every station, workflow, and record system is designed for regulatory compliance from day one."
                titleClass="text-3xl sm:text-4xl"
              />
              <div className="mt-8 grid grid-cols-2 gap-4">
                {facilitySpecs.map((s) => (
                  <div key={s.label} className="p-4 rounded-[12px] " style={{background:"#FFFFFF",border:"1px solid rgba(11,28,46,0.08)",borderRadius:"12px"}}>
                    <p className="text-xs mb-1" style={{color:"#52707F"}}>{s.label}</p>
                    <p className="font-semibold text-sm" style={{color:"#0B1C2E"}}>{s.value}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              {[
                { title: 'Cleanroom Manufacturing', desc: 'ISO Class 7 classified manufacturing halls with continuous particle monitoring, positive pressure, and HEPA filtration. Suitable for sterile device production.' },
                { title: 'In-Process Quality Control', desc: '100% dimensional inspection on critical-to-function parameters. Vision systems verify assembly integrity on every unit leaving the line.' },
                { title: 'On-Site EO Sterilisation', desc: 'In-house ethylene oxide sterilisation chamber eliminates reliance on third-party sterilisation and gives us full batch traceability.' },
                { title: 'Full Batch Traceability', desc: 'Every finished unit is traceable to its raw material lot, production shift, and sterilisation cycle — supporting post-market surveillance and recall management.' },
              ].map((item) => (
                <div key={item.title} className="p-5 rounded-[12px] rounded-xl transition-colors" style={{background:"#FFFFFF",border:"1px solid rgba(11,28,46,0.08)"}}>
                  <h4 className="font-heading font-semibold text-sm mb-2" style={{color:"#060E1A"}}>{item.title}</h4>
                  <p className="text-sm leading-relaxed" style={{color:"#52707F"}}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section id="leadership" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <SectionHeader
            label="Our Values"
            title="What We Stand For"
            align="center"
            titleClass="text-3xl sm:text-4xl"
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {values.map((v) => (
            <div key={v.title} className="p-6 rounded-[12px] bg-surface border border-white/10 hover:border-primary/30 transition-colors flex flex-col gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/15 border border-primary/20 flex items-center justify-center">
                <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-heading font-semibold text-sm" style={{color:"#0B1C2E"}}>{v.title}</h3>
              <p className="text-muted text-xs leading-relaxed flex-1">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <CTABand />
    </div>
  );
}
