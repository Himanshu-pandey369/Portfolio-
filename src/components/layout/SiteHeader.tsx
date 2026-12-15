import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { profileConfig } from '@/config/profile';
import type { Theme } from '@/hooks/useTheme';
import { Container } from '@/components/layout/Container';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

interface SiteHeaderProps {
  theme: Theme;
  onToggleTheme: () => void;
}

const navItems = [
  { label: 'Projects', to: '/#projects' },
  { label: 'Journey', to: '/#journey' },
  { label: 'DSA', to: '/#dsa' },
  { label: 'About', to: '/#about' },
  { label: 'Contact', to: '/#contact' },
];

export function SiteHeader({ theme, onToggleTheme }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-canvas/95 backdrop-blur-xs">
      <Container size="default" className="flex h-16 items-center justify-between gap-4">
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="group inline-flex items-center gap-2.5 text-ink"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] border-[1.5px] border-border-ink bg-surface font-display text-sm font-bold tracking-tight text-ink shadow-[2px_2px_0_0_var(--shadow-offset)] transition-transform group-hover:-translate-y-0.5">
            {profileConfig.monogram}
          </span>
          <span className="font-display text-lg font-semibold tracking-tight">
            {profileConfig.shortName}
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-[6px] px-3 py-1.5 text-sm font-medium text-ink-secondary transition-colors hover:bg-muted hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
          <div className="ml-2 border-l border-border pl-2">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          </div>
        </nav>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[6px] border-[1.5px] border-border-strong bg-surface text-ink transition-colors hover:border-border-ink hover:bg-muted"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </Container>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile"
          className="border-t border-border bg-canvas md:hidden"
        >
          <Container size="default" className="flex flex-col py-3">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                className="rounded-[6px] px-3 py-2.5 text-sm font-medium text-ink-secondary transition-colors hover:bg-muted hover:text-ink"
              >
                {item.label}
              </Link>
            ))}
          </Container>
        </nav>
      )}
    </header>
  );
}