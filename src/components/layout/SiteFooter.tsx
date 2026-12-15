import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Code2, Github, Linkedin, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { profileConfig, type ProfileLink } from '@/config/profile';
import { Container } from '@/components/layout/Container';

const exploreLinks = [
  { label: 'Projects', to: '/#projects' },
  { label: 'Journey', to: '/#journey' },
  { label: 'DSA', to: '/#dsa' },
  { label: 'About', to: '/#about' },
  { label: 'Contact', to: '/#contact' },
];

const bottomSocialLinks = profileConfig.socialLinks.filter(
  (link) => link.kind === 'github' || link.kind === 'linkedin' || link.kind === 'email'
);

function SocialIcon({ kind }: { kind: ProfileLink['kind'] }) {
  const iconClass = 'h-4 w-4 shrink-0';
  switch (kind) {
    case 'github':
      return <Github className={iconClass} aria-hidden="true" />;
    case 'linkedin':
      return <Linkedin className={iconClass} aria-hidden="true" />;
    case 'leetcode':
      return <Code2 className={iconClass} aria-hidden="true" />;
    case 'email':
      return <Mail className={iconClass} aria-hidden="true" />;
  }
}

export function SiteFooter() {
  const footerRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ['start end', 'end end'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 20,
    mass: 0.5,
  });
  const peekY = useTransform(smoothProgress, [0.08, 0.92], ['-75%', '12%']);

  return (
    <footer
      ref={footerRef}
      className="relative mt-20 w-full overflow-hidden bg-[var(--footer-bg)] text-[var(--footer-ink)]"
    >
      {/* Inverted scalloped cloud-wave top edge matching the reference screenshot */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative w-full bg-[var(--footer-bg)] leading-none select-none"
      >
        {/* Layer 1 (z-10): Pre-cropped upside-down avatar peeking down strictly behind the curved cap */}
        {!profileConfig.avatar.isPlaceholder && (
          <div className="pointer-events-none absolute top-0 left-[19%] z-10 hidden -translate-x-1/2 sm:block">
            <motion.img
              src="/images/himanshu-avatar-peek.png"
              alt=""
              width={300}
              height={380}
              loading="lazy"
              decoding="async"
              style={{ y: peekY }}
              className="block h-[112px] w-auto object-contain select-none will-change-transform sm:h-[136px] md:h-[158px]"
            />
          </div>
        )}

        {/* Layer 2 (z-20): Upper canvas cloud cap masks the avatar along the exact curved peak */}
        <svg
          viewBox="0 0 1440 164"
          fill="none"
          preserveAspectRatio="none"
          className="relative z-20 block h-[88px] w-full sm:h-[118px] md:h-[146px]"
        >
          <path
            d="M0 0 L1440 0 L1440 124 C1396 130, 1336 126, 1286 102 C1254 166, 1132 164, 1052 128 C964 156, 862 142, 812 88 C742 114, 636 102, 578 42 C494 88, 332 82, 274 26 C206 72, 96 86, 0 54 Z"
            fill="var(--bg-canvas)"
          />
        </svg>
      </div>

      {/* Subtle layered cloud shape near bottom-left */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 w-full overflow-hidden leading-none select-none"
      >
        <svg
          viewBox="0 0 1440 150"
          fill="none"
          preserveAspectRatio="none"
          className="block h-[96px] w-full sm:h-[120px] md:h-[140px]"
        >
          <path
            d="M0 54 C96 26, 198 76, 312 62 C428 48, 526 98, 668 112 C760 122, 842 134, 920 150 L0 150 Z"
            fill="var(--footer-cloud-bottom)"
          />
        </svg>
      </div>

      <Container
        size="default"
        className="relative z-10 pt-8 pb-12 sm:pt-12 sm:pb-16 md:pt-14 md:pb-20"
      >
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-[1.45fr_0.85fr_0.9fr] md:gap-12 lg:gap-16">
          {/* Left column — Personal branding and contact */}
          <div className="space-y-5 sm:col-span-2 md:col-span-1">
            <div className="space-y-2">
              <p className="font-display text-2xl font-bold tracking-tight text-[var(--footer-ink)]">
                {profileConfig.name}
              </p>
              <p className="max-w-sm text-sm leading-relaxed text-[var(--footer-ink-secondary)]">
                Building full-stack web apps, backend systems, and practical AI projects.
              </p>
            </div>

            <div className="space-y-2.5">
              <p className="max-w-sm text-sm leading-relaxed text-[var(--footer-ink-secondary)]">
                Have a project idea or want to chat? Reach out directly by email.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={profileConfig.links.email}
                  className="inline-flex items-center gap-2 rounded-[6px] border border-[var(--footer-border)] bg-surface/80 px-3.5 py-2 font-mono text-xs font-medium text-[var(--footer-ink)] transition-colors hover:border-[var(--footer-ink)] hover:bg-surface"
                >
                  <Mail className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                  <span>{profileConfig.email}</span>
                </a>
              </div>
            </div>

            <div className="space-y-2 border-t border-[var(--footer-border)] pt-4">
              <p className="font-mono text-[11px] text-[var(--footer-ink-muted)]">
                &copy; 2026 {profileConfig.name}. All Rights Reserved.
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-[var(--footer-ink-secondary)]">
                <a
                  href={profileConfig.links.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="transition-colors hover:text-[var(--footer-ink)]"
                >
                  GitHub
                </a>
                <a
                  href={profileConfig.links.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="transition-colors hover:text-[var(--footer-ink)]"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>

          {/* Middle column — Explore */}
          <div className="space-y-4">
            <h2 className="font-mono text-[11px] font-semibold tracking-wider text-[var(--footer-ink-muted)] uppercase">
              Explore
            </h2>
            <ul className="space-y-2.5 text-sm">
              {exploreLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-block text-[var(--footer-ink-secondary)] transition-colors hover:text-[var(--footer-ink)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Right column — Connect */}
          <div className="flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <h2 className="font-mono text-[11px] font-semibold tracking-wider text-[var(--footer-ink-muted)] uppercase">
                Connect
              </h2>
              <ul className="space-y-2.5 text-sm">
                {profileConfig.socialLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={link.kind === 'email' ? undefined : '_blank'}
                      rel={link.kind === 'email' ? undefined : 'noreferrer noopener'}
                      className="inline-flex items-center gap-2 text-[var(--footer-ink-secondary)] transition-colors hover:text-[var(--footer-ink)]"
                    >
                      <SocialIcon kind={link.kind} />
                      <span>{link.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <ul className="flex items-center gap-2.5" aria-label="Social links">
              {bottomSocialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.kind === 'email' ? undefined : '_blank'}
                    rel={link.kind === 'email' ? undefined : 'noreferrer noopener'}
                    aria-label={link.label}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-[6px] border border-[var(--footer-border)] bg-surface/65 text-[var(--footer-ink-secondary)] transition-colors hover:border-[var(--footer-ink)] hover:text-[var(--footer-ink)]"
                  >
                    <SocialIcon kind={link.kind} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </footer>
  );
}