import type { ProjectSlug } from '@/data/projects';

interface ProjectSpecimenProps {
  slug: ProjectSlug;
  className?: string;
}

/**
 * Abstract ink-on-paper SVG motifs for featured project rows.
 * Decorative only — does not depict unverified features or metrics.
 */
export function ProjectSpecimen({ slug, className = '' }: ProjectSpecimenProps) {
  if (slug === 'nexusmind') {
    return (
      <div
        aria-hidden="true"
        className={`relative flex h-44 w-full items-center justify-center overflow-hidden rounded-[8px] border border-border bg-muted p-4 sm:h-52 ${className}`}
      >
        <svg viewBox="0 0 280 150" fill="none" className="h-full w-full max-w-[260px]">
          {/* Subtle notebook grid */}
          <path
            d="M20 30H260M20 75H260M20 120H260M70 15V135M140 15V135M210 15V135"
            stroke="var(--border)"
            strokeWidth="1"
            strokeDasharray="3 4"
          />
          {/* Connector paths representing multi-agent nodes */}
          <path
            d="M70 75C105 75 105 38 140 38C175 38 175 75 210 75"
            stroke="var(--text-primary)"
            strokeWidth="1.6"
            strokeOpacity="0.65"
          />
          <path
            d="M70 75C105 75 105 112 140 112C175 112 175 75 210 75"
            stroke="var(--accent-secondary)"
            strokeWidth="1.6"
            strokeDasharray="4 3"
          />
          <path
            d="M70 75H210"
            stroke="var(--accent-primary)"
            strokeWidth="1.8"
          />
          {/* Nodes */}
          <rect x="52" y="57" width="36" height="36" rx="6" fill="var(--bg-surface)" stroke="var(--text-primary)" strokeWidth="1.6" />
          <circle cx="70" cy="75" r="5" fill="var(--accent-primary)" />

          <rect x="122" y="20" width="36" height="36" rx="6" fill="var(--bg-surface)" stroke="var(--text-primary)" strokeWidth="1.6" />
          <circle cx="140" cy="38" r="4" fill="var(--accent-sun)" />

          <rect x="122" y="94" width="36" height="36" rx="6" fill="var(--bg-surface)" stroke="var(--accent-secondary)" strokeWidth="1.6" />
          <circle cx="140" cy="112" r="4" fill="var(--accent-secondary)" />

          <rect x="192" y="57" width="36" height="36" rx="6" fill="var(--bg-surface)" stroke="var(--text-primary)" strokeWidth="1.6" />
          <path d="M203 75L208 80L218 70" stroke="var(--accent-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="absolute right-3 bottom-2 font-mono text-[10px] tracking-wider text-ink-tertiary uppercase">
          Fig. 01
        </span>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`relative flex h-44 w-full items-center justify-center overflow-hidden rounded-[8px] border border-border bg-muted p-4 sm:h-52 ${className}`}
    >
      <svg viewBox="0 0 280 150" fill="none" className="h-full w-full max-w-[260px]">
        {/* Drafting diagonals */}
        <path
          d="M28 128H252M40 24H240"
          stroke="var(--border-strong)"
          strokeWidth="1"
          strokeDasharray="3 4"
        />
        {/* Certification badge / shield motif */}
        <path
          d="M140 22L192 40V76C192 104 169 122 140 132C111 122 88 104 88 76V40L140 22Z"
          fill="var(--bg-surface)"
          stroke="var(--text-primary)"
          strokeWidth="1.8"
        />
        <path
          d="M140 34L180 48V75C180 96 162 110 140 119C118 110 100 96 100 75V48L140 34Z"
          stroke="var(--accent-secondary)"
          strokeWidth="1.4"
          strokeDasharray="4 3"
        />
        <path
          d="M124 76L135 87L158 62"
          stroke="var(--accent-primary)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Corner registration marks */}
        <circle cx="56" cy="54" r="3" fill="var(--accent-sun)" />
        <circle cx="224" cy="94" r="3" fill="var(--accent-primary)" />
        <path d="M50 104L64 96M216 54L230 46" stroke="var(--accent-secondary)" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
      <span className="absolute right-3 bottom-2 font-mono text-[10px] tracking-wider text-ink-tertiary uppercase">
        Fig. 02
      </span>
    </div>
  );
}
