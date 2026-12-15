import { ArrowLeft } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { ButtonLink } from '@/components/ui/ButtonLink';

export function NotFoundPage() {
  return (
    <section className="py-24">
      <Container size="narrow" className="space-y-6">
        <p className="font-mono text-xs font-medium tracking-wider text-terracotta uppercase">
          404
        </p>
        <h1 className="font-display text-4xl font-bold text-ink">
          Page not found
        </h1>
        <p className="text-sm text-ink-secondary">
          The page you are looking for does not exist or has not been published yet.
        </p>
        <ButtonLink to="/" variant="secondary">
          <ArrowLeft className="h-4 w-4" />
          <span>Return home</span>
        </ButtonLink>
      </Container>
    </section>
  );
}
