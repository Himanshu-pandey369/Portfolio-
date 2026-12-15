import { motion } from 'framer-motion';
import { ArrowUpRight, Award } from 'lucide-react';
import { dsaSnapshot } from '@/data/dsa';
import { Container } from '@/components/layout/Container';
import { Tag } from '@/components/ui/Tag';
import { SectionHeading } from '@/components/sections/SectionHeading';

export function DsaSnapshotSection() {
  const { totalSolved, breakdown, languages, badges, profileUrl } = dsaSnapshot;

  const easyPct = (breakdown.easy / totalSolved) * 100;
  const mediumPct = (breakdown.medium / totalSolved) * 100;
  const hardPct = (breakdown.hard / totalSolved) * 100;

  return (
    <section id="dsa" aria-labelledby="dsa-heading" className="py-12 sm:py-16">
      <Container size="default">
        <SectionHeading
          id="dsa-heading"
          index="04 / Practice Log"
          title="DSA Snapshot"
          subtitle="A historical LeetCode snapshot recorded for reference — not live-synced."
          action={<Tag tone="ochre">Historical snapshot</Tag>}
        />

        <div className="tactile-frame p-6 sm:p-8">
          <div className="grid gap-8 md:grid-cols-12">
            {/* Total & Difficulty Breakdown */}
            <div className="space-y-5 md:col-span-7">
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <p className="font-mono text-xs text-ink-tertiary uppercase">
                    Problems Solved
                  </p>
                  <p className="mt-1 font-display text-4xl font-bold text-ink sm:text-5xl">
                    {totalSolved}
                  </p>
                </div>

                <a
                  href={profileUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1 font-mono text-xs font-medium text-teal transition-colors hover:text-teal-hover"
                >
                  <span>LeetCode profile</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              {/* Segmented distribution bar */}
              <div className="space-y-2.5">
                <div
                  role="img"
                  aria-label={`Difficulty breakdown: ${breakdown.easy} Easy, ${breakdown.medium} Medium, ${breakdown.hard} Hard out of ${totalSolved} solved`}
                  className="flex h-3 w-full overflow-hidden rounded-[4px] border border-border-strong bg-muted"
                >
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.45, ease: 'easeOut' }}
                    style={{ width: `${easyPct}%`, transformOrigin: 'left' }}
                    className="h-full bg-teal"
                  />
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.45, delay: 0.08, ease: 'easeOut' }}
                    style={{ width: `${mediumPct}%`, transformOrigin: 'left' }}
                    className="h-full bg-ochre"
                  />
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.45, delay: 0.16, ease: 'easeOut' }}
                    style={{ width: `${hardPct}%`, transformOrigin: 'left' }}
                    className="h-full bg-terracotta"
                  />
                </div>

                <dl className="grid grid-cols-3 gap-3 pt-1">
                  <div>
                    <dt className="flex items-center gap-1.5 font-mono text-xs text-ink-secondary">
                      <span className="h-2.5 w-2.5 rounded-[2px] bg-teal" aria-hidden="true" />
                      Easy
                    </dt>
                    <dd className="mt-0.5 font-mono text-lg font-semibold text-ink">
                      {breakdown.easy}
                    </dd>
                  </div>
                  <div>
                    <dt className="flex items-center gap-1.5 font-mono text-xs text-ink-secondary">
                      <span className="h-2.5 w-2.5 rounded-[2px] bg-ochre" aria-hidden="true" />
                      Medium
                    </dt>
                    <dd className="mt-0.5 font-mono text-lg font-semibold text-ink">
                      {breakdown.medium}
                    </dd>
                  </div>
                  <div>
                    <dt className="flex items-center gap-1.5 font-mono text-xs text-ink-secondary">
                      <span className="h-2.5 w-2.5 rounded-[2px] bg-terracotta" aria-hidden="true" />
                      Hard
                    </dt>
                    <dd className="mt-0.5 font-mono text-lg font-semibold text-ink">
                      {breakdown.hard}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Languages & Badge */}
            <div className="flex flex-col justify-between gap-5 border-t border-border pt-6 md:col-span-5 md:border-t-0 md:border-l md:pt-0 md:pl-8">
              <div className="space-y-2.5">
                <p className="font-mono text-xs text-ink-tertiary uppercase">
                  Languages Used
                </p>
                <ul className="space-y-2">
                  {languages.map((lang) => (
                    <li
                      key={lang.name}
                      className="flex items-center justify-between font-mono text-sm"
                    >
                      <span className="text-ink-secondary">{lang.name}</span>
                      <span className="font-semibold text-ink">{lang.solved}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2.5 border-t border-border pt-4">
                {badges.map((badge) => (
                  <div key={badge} className="flex items-center gap-2 text-sm text-ink-secondary">
                    <Award className="h-4 w-4 text-ochre" aria-hidden="true" />
                    <span className="font-mono text-xs">{badge}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
