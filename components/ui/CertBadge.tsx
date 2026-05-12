import { Certification } from '@/lib/data/certifications';

interface CertBadgeProps {
  cert: Pick<Certification, 'shortName' | 'issuingBody' | 'name'>;
  compact?: boolean;
}

export function CertBadge({ cert, compact = false }: CertBadgeProps) {
  if (compact) {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-gold/10 border border-gold/30 text-gold text-xs font-medium">
        <span className="w-1.5 h-1.5 rounded-full bg-gold" />
        {cert.shortName}
      </span>
    );
  }
  return (
    <div className="flex items-start gap-3 p-4 rounded-[12px] transition-colors" style={{background:'#FAFCFE', border:'1px solid rgba(200,163,82,0.2)'}}>
      <div className="mt-0.5 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" style={{background:'rgba(200,163,82,0.12)'}}>
        <span className="text-xs font-bold" style={{color:'#B8860B'}}>✓</span>
      </div>
      <div>
        <p className="font-semibold text-sm" style={{color:'#0B1C2E'}}>{cert.shortName}</p>
        <p className="text-xs mt-0.5" style={{color:'#52707F'}}>{cert.issuingBody}</p>
      </div>
    </div>
  );
}
