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
    <div className="flex items-start gap-3 p-4 rounded-[12px] bg-surface border border-gold/20 hover:border-gold/50 transition-colors">
      <div className="mt-0.5 w-8 h-8 rounded-full bg-gold/15 flex items-center justify-center flex-shrink-0">
        <span className="text-gold text-xs font-bold">✓</span>
      </div>
      <div>
        <p className="text-white font-semibold text-sm">{cert.shortName}</p>
        <p className="text-muted text-xs mt-0.5">{cert.issuingBody}</p>
      </div>
    </div>
  );
}
