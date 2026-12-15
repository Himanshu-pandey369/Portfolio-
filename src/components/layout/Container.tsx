import type { ReactNode } from 'react';

interface ContainerProps {
  children: ReactNode;
  size?: 'narrow' | 'default' | 'wide';
  className?: string;
}

const sizeClasses: Record<NonNullable<ContainerProps['size']>, string> = {
  narrow: 'max-w-2xl',
  default: 'max-w-5xl',
  wide: 'max-w-6xl',
};

export function Container({
  children,
  size = 'default',
  className = '',
}: ContainerProps) {
  return (
    <div className={`mx-auto w-full px-5 sm:px-8 ${sizeClasses[size]} ${className}`}>
      {children}
    </div>
  );
}
