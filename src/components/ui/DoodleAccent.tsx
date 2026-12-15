interface DoodleProps {
  className?: string;
}

/**
 * Subtle hand-drawn underline accent inspired by editorial margin notes.
 */
export function DoodleUnderline({ className = '' }: DoodleProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 12"
      fill="none"
      className={`pointer-events-none h-2.5 w-full ${className}`}
      preserveAspectRatio="none"
    >
      <path
        d="M2 8.5C38 3.2 84 1.8 128 5.2C149 6.8 164 7.8 178 4.2"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Small hand-drawn asterisk for margin callouts and editorial breaks.
 */
export function DoodleAsterisk({ className = '' }: DoodleProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className={`h-4 w-4 ${className}`}
    >
      <path
        d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Curved hand-drawn margin arrow pointing toward an element.
 */
export function DoodleArrow({ className = '' }: DoodleProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 32"
      fill="none"
      className={`h-7 w-11 ${className}`}
    >
      <path
        d="M3 6C12 4 24 8 34 22"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M26 22.5L35 23.2L34.5 14"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Gentle wavy rule for breaking up editorial sections.
 */
export function DoodleWave({ className = '' }: DoodleProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 96 10"
      fill="none"
      className={`h-2.5 w-24 ${className}`}
    >
      <path
        d="M2 6C10 2 18 2 26 6C34 10 42 10 50 6C58 2 66 2 74 6C82 10 88 8 94 5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
