import { journeyEntries, type JourneyEntry } from '@/data/journey';
import { Container } from '@/components/layout/Container';
import { Tag } from '@/components/ui/Tag';
import { SectionHeading } from '@/components/sections/SectionHeading';

const dotClasses: Record<JourneyEntry['accent'], string> = {
  terracotta: 'bg-terracotta border-terracotta',
  teal: 'bg-teal border-teal',
  ochre: 'bg-ochre border-ochre',
};

export function DeveloperJourneySection() {
  return (
    <section id="journey" aria-labelledby="journey-heading" className="py-12 sm:py-16">
      <Container size="default">
        <SectionHeading
          id="journey-heading"
          index="03 / Journey"
          title="Developer Journey"
          subtitle="Verified chapters so far — ordered by theme rather than unconfirmed dates."
        />

        <ol className="relative space-y-6 border-l-[1.5px] border-border-strong pl-6 sm:pl-8">
          {journeyEntries.map((entry) => (
            <li key={entry.id} className="relative">
              <span
                aria-hidden="true"
                className={`absolute top-1.5 -left-[31px] h-3 w-3 rounded-full border-2 ring-4 ring-canvas sm:-left-[39px] ${dotClasses[entry.accent]}`}
              />

              <div className="tactile-frame p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-medium tracking-wider text-ink-tertiary uppercase">
                    {entry.label}
                  </span>
                  {entry.tag && <Tag tone={entry.accent}>{entry.tag}</Tag>}
                </div>

                <h3 className="mt-2 font-display text-xl font-semibold text-ink">
                  {entry.title}
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-secondary">
                  {entry.summary}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
