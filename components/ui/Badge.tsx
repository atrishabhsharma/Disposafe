import { ReactNode } from 'react';

interface BadgeProps {
  variant?: 'default' | 'gold' | 'teal' | 'outline' | 'muted';
  children: ReactNode;
  className?: string;
}

const variants: Record<string, string> = {
  default: 'bg-primary/20 text-accent border border-primary/30',
  gold: 'bg-gold/10 text-gold border border-gold/40',
  teal: 'bg-accent/15 text-accent border border-accent/30',
  outline: 'border border-white/20 text-white/70',
  muted: 'bg-white/5 text-muted border border-white/10',
};

export function Badge({ variant = 'default', children, className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium tracking-wide ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
