'use client';

import Link from 'next/link';
import { ReactNode } from 'react';

interface ButtonProps {
  variant?: 'primary' | 'outline' | 'ghost' | 'white' | 'white-outline';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  onClick?: () => void;
  children: ReactNode;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

const variantStyles: Record<string, React.CSSProperties> = {
  primary: {
    background: 'linear-gradient(135deg, #0A7EA4 0%, #0E9CC8 100%)',
    border: '1px solid rgba(18,179,216,0.4)',
    color: '#fff',
    boxShadow: '0 0 0 0 rgba(10,126,164,0.4)',
  },
  outline: {
    background: 'transparent',
    border: '1px solid rgba(10,126,164,0.5)',
    color: '#12B3D8',
  },
  ghost: {
    background: 'transparent',
    border: '1px solid rgba(255,255,255,0.1)',
    color: 'rgba(255,255,255,0.7)',
  },
  white: {
    background: '#F4F6F8',
    border: '1px solid transparent',
    color: '#060F1A',
  },
  'white-outline': {
    background: 'transparent',
    border: '1px solid rgba(255,255,255,0.5)',
    color: '#F4F6F8',
  },
};

const sizes: Record<string, string> = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3.5 text-sm',
};

export function Button({
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  children,
  className = '',
  type = 'button',
  disabled = false,
}: ButtonProps) {
  const base = 'inline-flex items-center gap-2 font-semibold rounded-[4px] transition-all duration-200 cursor-pointer select-none tracking-wide active:scale-[0.97]';
  const cls = `${base} ${sizes[size]} ${className} ${disabled ? 'opacity-40 pointer-events-none' : ''}`;
  const style = variantStyles[variant];

  if (href) {
    return (
      <Link
        href={href}
        className={cls}
        style={style}
        onMouseEnter={(e) => {
          if (variant === 'primary') {
            (e.currentTarget as HTMLElement).style.boxShadow = '0 0 24px rgba(10,126,164,0.5)';
            (e.currentTarget as HTMLElement).style.filter = 'brightness(1.1)';
          }
          if (variant === 'outline') {
            (e.currentTarget as HTMLElement).style.background = 'rgba(10,126,164,0.1)';
            (e.currentTarget as HTMLElement).style.borderColor = 'rgba(18,179,216,0.8)';
          }
        }}
        onMouseLeave={(e) => {
          if (variant === 'primary') {
            (e.currentTarget as HTMLElement).style.boxShadow = 'none';
            (e.currentTarget as HTMLElement).style.filter = 'none';
          }
          if (variant === 'outline') {
            (e.currentTarget as HTMLElement).style.background = 'transparent';
            (e.currentTarget as HTMLElement).style.borderColor = 'rgba(10,126,164,0.5)';
          }
        }}
      >
        {children}
      </Link>
    );
  }
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cls}
      style={style}
      onMouseEnter={(e) => {
        if (variant === 'primary') {
          (e.currentTarget as HTMLElement).style.boxShadow = '0 0 24px rgba(10,126,164,0.5)';
          (e.currentTarget as HTMLElement).style.filter = 'brightness(1.1)';
        }
        if (variant === 'outline') {
          (e.currentTarget as HTMLElement).style.background = 'rgba(10,126,164,0.1)';
          (e.currentTarget as HTMLElement).style.borderColor = 'rgba(18,179,216,0.8)';
        }
      }}
      onMouseLeave={(e) => {
        if (variant === 'primary') {
          (e.currentTarget as HTMLElement).style.boxShadow = 'none';
          (e.currentTarget as HTMLElement).style.filter = 'none';
        }
        if (variant === 'outline') {
          (e.currentTarget as HTMLElement).style.background = 'transparent';
          (e.currentTarget as HTMLElement).style.borderColor = 'rgba(10,126,164,0.5)';
        }
      }}
    >
      {children}
    </button>
  );
}
