import type { Metadata } from 'next';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ContactForm } from '@/components/layout/ContactForm';

export const metadata: Metadata = {
  title: 'OEM & Private Label Manufacturing',
  description:
    'Custom OEM manufacturing, private label, and contract manufacturing for medical device brands. ISO 13485-certified, FDA and CE compliant production from India.',
};

const services = [
  {
    title: 'OEM Manufacturing',
    icon: '🏭',
    desc: 'Full OEM production to your design specifications. We manufacture to your drawings, with your part numbers and documentation. Full regulatory file support included.',
    points: ['Custom tooling and moulds', 'Design-for-manufacture review', 'Technical file compilation', 'FDA/CE regulatory support'],
  },
  {
    title: 'Private Label',
    icon: '🏷️',
    desc: 'Your brand, our products. Choose from the Disposafe catalogue, and we apply your branding, labels, and packaging. Fastest route to a branded medical device product range.',
    points: ['Full Disposafe SKU access', 'Custom labelling and IFU', 'Custom packaging design', 'Minimum order flexibility'],
  },
  {
    title: 'Contract Manufacturing',
    icon: '⚙️',
    desc: 'Capacity-on-demand for your existing product lines. We validate against your existing technical files and produce under your quality system approval.',
    points: ['Process validation support', 'Your quality system integration', 'Capacity flexibility', 'Long-term supply agreements'],
  },
];

const processSteps = [
  { step: '01', title: 'Initial Enquiry', desc: 'Submit your requirements via our OEM enquiry form. We respond within 24 business hours to schedule a discovery call.' },
  { step: '02', title: 'NDA & Scoping', desc: 'Mutual NDA signed before any technical discussion. We scope the project, agree on deliverables, and confirm regulatory pathway.' },
  { step: '03', title: 'Specification Review', desc: 'Technical specifications reviewed by our R&D and regulatory teams. Feasibility confirmed, manufacturing plan drafted.' },
  { step: '04', title: 'Sampling & Validation', desc: 'Pre-production samples produced and submitted for your approval. Process validation documentation provided.' },
  { step: '05', title: 'Production & QC', desc: 'Full production run begins. 100% in-process QC. Batch records, CoA, and sterilisation certificates provided with each shipment.' },
  { step: '06', title: 'Delivery & Ongoing Support', desc: 'Products shipped with full regulatory documentation. Ongoing post-market surveillance support as required.' },
];

export default function OEMPage() {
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
              label="OEM & Contract Manufacturing"
              title="Custom Manufacturing & OEM Solutions"
              subtitle="From concept to CE-marked product — Disposafe offers full-service OEM, private label, and contract manufacturing capabilities. Our ISO 13485 quality system is your regulatory foundation."
              titleClass="text-4xl sm:text-5xl"
            />
            <div className="flex flex-wrap gap-4 mt-8">
              {['FDA 510(k) Support', 'CE MDR Technical Files', 'ISO 13485 QMS', 'CDSCO Dossiers'].map((b) => (
                <span key={b} className="px-3 py-1.5 rounded-full border border-gold/30 text-gold text-xs font-medium bg-gold/8">
                  ✓ {b}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <SectionHeader
            label="Services"
            title="Three Manufacturing Pathways"
            align="center"
            titleClass="text-3xl sm:text-4xl"
          />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <div key={s.title} className="p-8 rounded-[12px] hover:border-primary/40 transition-all duration-300 flex flex-col gap-4" style={{background:"#FFFFFF",border:"1px solid rgba(11,28,46,0.08)"}}>
              <span className="text-3xl">{s.icon}</span>
              <h3 className="font-heading font-bold text-xl" style={{color:"#0B1C2E"}}>{s.title}</h3>
              <p className="text-sm leading-relaxed flex-1" style={{color:"#52707F"}}>{s.desc}</p>
              <ul className="space-y-2 pt-2 border-t" style={{borderColor:"rgba(11,28,46,0.08)"}}>
                {s.points.map((p) => (
                  <li key={p} className="flex items-center gap-2 text-sm" style={{color:"#52707F"}}>
                    <span className="w-1 h-1 rounded-full bg-accent flex-shrink-0" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="py-20 border-y" style={{background:"#F5F9FC",borderColor:"rgba(11,28,46,0.1)"}}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <SectionHeader
              label="Process"
              title="From Enquiry to Delivery"
              align="center"
              titleClass="text-3xl sm:text-4xl"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {processSteps.map((s) => (
              <div key={s.step} className="p-6 rounded-[12px] hover:border-primary/30" style={{background:"#FFFFFF",border:"1px solid rgba(11,28,46,0.08)"}}>
                <span className="font-heading font-extrabold text-4xl text-primary/20">{s.step}</span>
                <h4 className="font-heading font-semibold" style={{color:"#0B1C2E"}}>{s.title}</h4>
                <p className="text-muted text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OEM Enquiry Form */}
      <section id="enquiry" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <SectionHeader
              label="Get Started"
              title="Start an OEM Enquiry"
              subtitle="Share your requirements and we'll schedule a scoping call within 24 business hours. All enquiries are treated with full confidentiality."
              titleClass="text-3xl sm:text-4xl"
            />
            <div className="mt-8 space-y-4">
              {[
                { label: 'Response Time', value: 'Within 24 business hours' },
                { label: 'Minimum Order', value: 'Flexible — enquire for details' },
                { label: 'Sample Lead Time', value: '4–6 weeks for first samples' },
                { label: 'Production Lead Time', value: '8–12 weeks from PO' },
              ].map((i) => (
                <div key={i.label} className="flex justify-between py-3 border-b" style={{borderColor:"rgba(11,28,46,0.08)"}}>
                  <span className="text-sm" style={{color:"#52707F"}}>{i.label}</span>
                  <span className="text-sm font-medium" style={{color:"#0B1C2E"}}>{i.value}</span>
                </div>
              ))}
            </div>
          </div>
          <ContactForm variant="oem" />
        </div>
      </section>
    </div>
  );
}
