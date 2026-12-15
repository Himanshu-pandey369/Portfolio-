import { ArrowUpRight, Github, Globe } from 'lucide-react';
import { otherProjects } from '@/data/projects';
import { Container } from '@/components/layout/Container';
import { SectionHeading } from '@/components/sections/SectionHeading';

export function OtherProjectsSection() {
  return (
    <section
      id="other-projects"
      aria-labelledby="other-projects-heading"
      className="py-12 sm:py-16"
    >
      <Container size="default">
        <SectionHeading
          id="other-projects-heading"
          index="02 / Archive"
          title="Other Projects"
          subtitle="Additional builds, experiments, and workflow practice repositories."
        />

        <ul className="divide-y divide-border border-y border-border">
          {otherProjects.map((project, idx) => {
            const primaryHref = project.links.live ?? project.links.github;
            const hasLinks = Boolean(project.links.live || project.links.github);

            return (
              <li
                key={project.slug}
                className="group grid gap-3 px-2 py-5 transition-colors hover:bg-muted/60 sm:grid-cols-[auto_1fr_auto] sm:items-start sm:gap-6 sm:px-4"
              >
                <span className="pt-1 font-mono text-xs text-ink-tertiary">
                  {String(idx + 3).padStart(2, '0')}
                </span>

                <div className="space-y-1.5">
                  <h3 className="font-display text-xl font-semibold text-ink">
                    {primaryHref ? (
                      <a
                        href={primaryHref}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1.5 transition-colors hover:text-terracotta"
                      >
                        <span>{project.title}</span>
                        <ArrowUpRight
                          className="h-4 w-4 text-ink-tertiary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-terracotta"
                          aria-hidden="true"
                        />
                      </a>
                    ) : (
                      project.title
                    )}
                  </h3>

                  <p className="max-w-2xl text-sm leading-relaxed text-ink-secondary">
                    {project.tagline}
                  </p>

                  {project.stack.length > 0 && (
                    <p className="pt-0.5 font-mono text-[11px] leading-relaxed text-ink-tertiary">
                      {project.stack.join(' · ')}
                    </p>
                  )}
                </div>

                {hasLinks && (
                  <div className="flex flex-wrap items-center gap-3 pt-0.5 sm:justify-end">
                    {project.links.live && (
                      <a
                        href={project.links.live}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1.5 rounded-[4px] border border-border bg-surface px-2.5 py-1 font-mono text-[11px] font-medium text-ink-secondary transition-colors hover:border-teal hover:text-teal"
                      >
                        <Globe className="h-3 w-3" aria-hidden="true" />
                        <span>Live</span>
                      </a>
                    )}

                    {project.links.github && (
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1.5 rounded-[4px] border border-border bg-surface px-2.5 py-1 font-mono text-[11px] font-medium text-ink-secondary transition-colors hover:border-border-ink hover:text-ink"
                      >
                        <Github className="h-3 w-3" aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}