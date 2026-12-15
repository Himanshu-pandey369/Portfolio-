import { Github, Linkedin, Mail } from 'lucide-react';
import { profileConfig } from '@/config/profile';
import { Container } from '@/components/layout/Container';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { CopyEmailButton } from '@/components/ui/CopyEmailButton';
import { DoodleAsterisk } from '@/components/ui/DoodleAccent';
import { SectionHeading } from '@/components/sections/SectionHeading';

export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="py-12 sm:py-16">
      <Container size="default">
        <SectionHeading
          id="contact-heading"
          index="06 / Contact"
          title="Say Hello"
          subtitle="Open to thoughtful conversations about projects, backend systems, or AI engineering."
        />

        <div className="tactile-frame relative overflow-hidden p-6 sm:p-8">
          <DoodleAsterisk
            aria-hidden="true"
            className="absolute top-5 right-5 h-6 w-6 text-ochre/70"
          />

          <div className="max-w-xl space-y-5">
            <div className="space-y-2">
              <p className="font-mono text-xs text-ink-tertiary uppercase">
                Direct email
              </p>
              <a
                href={profileConfig.links.email}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-block font-display text-2xl font-bold text-ink underline decoration-terracotta decoration-2 underline-offset-4 transition-colors hover:text-terracotta sm:text-3xl break-all"
              >
                {profileConfig.email}
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <ButtonLink href={profileConfig.links.email} external variant="primary">
                <Mail className="h-4 w-4" />
                <span>Send an email</span>
              </ButtonLink>
              <CopyEmailButton email={profileConfig.email} />
              <ButtonLink href={profileConfig.links.github} external variant="secondary">
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </ButtonLink>
              <ButtonLink href={profileConfig.links.linkedin} external variant="secondary">
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
