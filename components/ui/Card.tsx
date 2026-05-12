import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
}

export function Card({ children, className = '', hover = false, glow = false }: CardProps) {
  return (
    <div
      className={`
        rounded-[12px] bg-surface border border-white/8 p-6
        ${hover ? 'transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_0_24px_rgba(10,126,164,0.2)]' : ''}
        ${glow ? 'shadow-[0_0_24px_rgba(10,126,164,0.15)]' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  );
}
