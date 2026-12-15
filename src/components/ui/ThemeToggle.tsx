import { motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import type { Theme } from '@/hooks/useTheme';

interface ThemeToggleProps {
  theme: Theme;
  onToggle: () => void;
}

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={isDark ? 'Switch to Warm Paper (light)' : 'Switch to Midnight Ink (dark)'}
      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[6px] border-[1.5px] border-border-strong bg-surface text-ink transition-colors hover:border-border-ink hover:bg-muted"
    >
      <motion.span
        key={theme}
        initial={{ rotate: -25, opacity: 0, scale: 0.85 }}
        animate={{ rotate: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
        className="flex items-center justify-center"
      >
        {isDark ? <Sun className="h-4 w-4 text-ochre" /> : <Moon className="h-4 w-4 text-ink" />}
      </motion.span>
    </button>
  );
}
