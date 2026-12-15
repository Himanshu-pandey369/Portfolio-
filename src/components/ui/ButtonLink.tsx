import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

type Variant = 'primary' | 'secondary' | 'ghost';

interface BaseProps {
  children: ReactNode;
  variant?: Variant;
  className?: string;
}

type InternalProps = BaseProps & {
  to: string;
  href?: never;
  external?: never;
};

type ExternalProps = BaseProps & {
  href: string;
  external?: boolean;
  to?: never;
};

const variantClasses: Record<Variant, string> = {
  primary:
    'tactile-interactive bg-terracotta text-[#fffaf5] hover:bg-terracotta-hover',
  secondary:
    'tactile-interactive bg-surface text-ink hover:bg-muted',
  ghost:
    'rounded-[6px] border border-transparent text-ink-secondary hover:bg-muted hover:text-ink',
};

const sharedClasses =
  'inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium transition-colors';

export function ButtonLink(props: InternalProps | ExternalProps) {
  const { children, variant = 'secondary', className = '' } = props;
  const classes = `${sharedClasses} ${variantClasses[variant]} ${className}`;

  if ('to' in props && props.to !== undefined) {
    return (
      <Link to={props.to} className={classes}>
        {children}
      </Link>
    );
  }

  const externalAttrs = props.external
    ? { target: '_blank', rel: 'noreferrer noopener' }
    : {};

  return (
    <a href={props.href} className={classes} {...externalAttrs}>
      {children}
    </a>
  );
}
