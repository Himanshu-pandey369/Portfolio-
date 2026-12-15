import type { ReactNode } from 'react';

interface SectionHeadingProps {
  id?: string;
  index: string;
  title: string;
  subtitle?: string;
  action?: ReactNode;
}

export function SectionHeading({
  id,
  index,
  title,
  subtitle,
  action,
}: SectionHeadingProps) {
  return (
    <div className="mb-8 flex flex-col gap-3 border-b border-border pb-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="space-y-1.5">
        <p className="font-mono text-xs font-medium tracking-wider text-terracotta uppercase">
          {index}
        </p>
        <h2
          id={id}
          className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl"
        >
          {title}
        </h2>
        {subtitle && (
          <p className="max-w-xl text-sm text-ink-secondary">{subtitle}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
