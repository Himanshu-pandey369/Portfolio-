import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CopyEmailButtonProps {
  email: string;
  className?: string;
}

export function CopyEmailButton({ email, className = '' }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable; leave mailto link as primary fallback.
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-live="polite"
      className={`tactile-interactive inline-flex cursor-pointer items-center justify-center gap-2 bg-surface px-4 py-2.5 text-sm font-medium text-ink hover:bg-muted ${className}`}
    >
      {copied ? (
        <>
          <Check className="h-4 w-4 text-teal" />
          <span>Copied</span>
        </>
      ) : (
        <>
          <Copy className="h-4 w-4 text-ink-secondary" />
          <span>Copy email</span>
        </>
      )}
    </button>
  );
}
