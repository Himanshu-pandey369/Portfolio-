import type { ReactNode } from 'react';

interface TagProps {
  children: ReactNode;
  tone?: 'default' | 'terracotta' | 'teal' | 'ochre';
  className?: string;
}

const toneClasses: Record<NonNullable<TagProps['tone']>, string> = {
  default: 'bg-muted text-ink-secondary border-border',
  terracotta: 'bg-terracotta/12 text-terracotta border-terracotta/30',
  teal: 'bg-teal/12 text-teal border-teal/30',
  ochre: 'bg-ochre/16 text-ink border-ochre/45',
};

export function Tag({ children, tone = 'default', className = '' }: TagProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-[4px] border px-2 py-0.5 font-mono text-xs font-medium tracking-tight ${toneClasses[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
