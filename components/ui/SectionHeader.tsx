interface SectionHeaderProps {
  label?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  titleClass?: string;
}

export function SectionHeader({
  label,
  title,
  subtitle,
  align = 'left',
  titleClass = '',
}: SectionHeaderProps) {
  const alignClass = align === 'center' ? 'text-center items-center' : 'text-left items-start';
  return (
    <div className={`flex flex-col gap-3.5 ${alignClass}`}>
      {label && (
        <div className="flex items-center gap-2.5" style={{ justifyContent: align === 'center' ? 'center' : 'flex-start' }}>
          {align !== 'center' && <span className="block w-4 h-px" style={{ background: '#12B3D8' }} />}
          <span
            className="text-[10px] font-semibold tracking-[0.2em] uppercase"
            style={{ color: '#12B3D8' }}
          >
            {label}
          </span>
          {align === 'center' && <span className="block w-4 h-px" style={{ background: '#12B3D8' }} />}
        </div>
      )}
      <h2
        className={`font-heading font-bold leading-tight tracking-[0.01em] ${titleClass}`}
        style={{ color: '#0B1C2E' }}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="text-base leading-relaxed max-w-2xl" style={{ color: '#52707F' }}>{subtitle}</p>
      )}
    </div>
  );
}
