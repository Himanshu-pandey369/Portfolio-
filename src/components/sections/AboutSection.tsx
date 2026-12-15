import { profileConfig } from '@/config/profile';
import { Container } from '@/components/layout/Container';
import { SectionHeading } from '@/components/sections/SectionHeading';

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-heading" className="py-12 sm:py-16">
      <Container size="default">
        <SectionHeading
          id="about-heading"
          index="05 / About"
          title="About"
        />

        <div className="grid gap-8 md:grid-cols-12">
          <div className="space-y-4 md:col-span-7">
            <p className="text-base leading-relaxed text-ink">
              I&rsquo;m {profileConfig.name}, a {profileConfig.education.degree} student at{' '}
              {profileConfig.education.institution} focused on building software across
              the stack.
            </p>
            <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
              My interests sit where thoughtful interfaces meet dependable backend
              systems and practical AI engineering. I prefer understanding how things
              work underneath—writing clean, readable code and documenting real projects
              honestly as I build them.
            </p>
          </div>

          <aside className="tactile-frame p-6 md:col-span-5">
            <p className="font-mono text-xs font-medium tracking-wider text-teal uppercase">
              Snapshot
            </p>
            <dl className="mt-4 divide-y divide-border text-sm">
              <div className="flex items-start justify-between gap-4 py-3">
                <dt className="font-mono text-xs text-ink-tertiary">Education</dt>
                <dd className="text-right font-medium text-ink">
                  {profileConfig.education.degree}, {profileConfig.education.institution}
                </dd>
              </div>
              <div className="flex items-start justify-between gap-4 py-3">
                <dt className="font-mono text-xs text-ink-tertiary">CGPA</dt>
                <dd className="font-mono font-semibold text-ink">
                  {profileConfig.education.cgpa}
                </dd>
              </div>
              <div className="flex flex-col gap-2 py-3">
                <dt className="font-mono text-xs text-ink-tertiary">Focus Areas</dt>
                <dd className="flex flex-wrap gap-x-2 gap-y-1 text-ink-secondary">
                  {profileConfig.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-sm border border-border bg-muted px-2 py-0.5 font-mono text-xs text-ink"
                    >
                      {area}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </Container>
    </section>
  );
}
