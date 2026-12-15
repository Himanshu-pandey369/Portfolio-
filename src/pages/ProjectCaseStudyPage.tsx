import { Activity, ArrowLeft, ArrowUpRight, Github, Globe, Server } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getProjectBySlug, type ProjectSlug } from '@/data/projects';
import { Container } from '@/components/layout/Container';
import { Tag } from '@/components/ui/Tag';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { ArchitectureDiagram } from '@/components/case-study/ArchitectureDiagrams';

interface ProjectCaseStudyPageProps {
  slug: ProjectSlug;
}

interface SectionProps {
  index: string;
  title: string;
  children: React.ReactNode;
}

function CaseStudySection({ index, title, children }: SectionProps) {
  return (
    <section className="space-y-4 border-t border-border pt-8 sm:pt-10">
      <div className="space-y-1.5">
        <p className="font-mono text-[11px] font-medium tracking-wider text-ink-tertiary uppercase">
          {index}
        </p>
        <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-[1.75rem]">
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}

export function ProjectCaseStudyPage({ slug }: ProjectCaseStudyPageProps) {
  const project = getProjectBySlug(slug);

  if (!project) {
    return (
      <Container size="narrow" className="py-16">
        <p className="font-mono text-sm text-ink-secondary">Project not found.</p>
      </Container>
    );
  }

  const cs = project.caseStudy;
  const hasAnyLink =
    Boolean(project.links.live) ||
    Boolean(project.links.github) ||
    Boolean(project.links.gateway) ||
    Boolean(project.links.health);

  return (
    <article className="py-12 sm:py-16">
      <Container size="narrow" className="space-y-10">
        <Link
          to="/#projects"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-secondary transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to projects</span>
        </Link>

        <header className="space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            {project.featured && <Tag tone="terracotta">Case Study</Tag>}
            {project.slug === 'ai-safe' && <Tag tone="ochre">SIH 2026 Prototype</Tag>}
            {project.slug === 'nexusmind' && <Tag tone="teal">5-Service Backend</Tag>}
          </div>

          <h1 className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            {project.title}
          </h1>

          <p className="max-w-2xl text-lg leading-relaxed text-ink-secondary">
            {project.tagline}
          </p>

          {project.role && (
            <p className="border-l-2 border-teal pl-3 font-mono text-xs text-ink-secondary">
              Role: {project.role}
            </p>
          )}

          {hasAnyLink && (
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              {project.links.live && (
                <ButtonLink href={project.links.live} external variant="primary">
                  <Globe className="h-4 w-4" aria-hidden="true" />
                  <span>Live frontend</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </ButtonLink>
              )}

              {project.links.github && (
                <ButtonLink href={project.links.github} external variant="secondary">
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </ButtonLink>
              )}

              {project.links.gateway && (
                <ButtonLink href={project.links.gateway} external variant="secondary">
                  <Server className="h-4 w-4" aria-hidden="true" />
                  <span>{project.slug === 'nexusmind' ? 'Gateway' : 'Backend API'}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </ButtonLink>
              )}

              {project.links.health && (
                <ButtonLink href={project.links.health} external variant="ghost" className="border-border">
                  <Activity className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                  <span className="font-mono text-xs">Health endpoint</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </ButtonLink>
              )}
            </div>
          )}
        </header>

        {cs ? (
          <>
            {/* 1. Overview */}
            <CaseStudySection index="01" title="Overview">
              <p className="max-w-2xl text-base leading-relaxed text-ink-secondary">
                {cs.overview}
              </p>
            </CaseStudySection>

            {/* 2. Problem and motivation */}
            <CaseStudySection index="02" title="Problem and motivation">
              <p className="max-w-2xl text-base leading-relaxed text-ink-secondary">
                {cs.problem}
              </p>
            </CaseStudySection>

            {/* 3. Solution / Proposed solution */}
            <CaseStudySection index="03" title={cs.solutionHeading}>
              <p className="max-w-2xl text-base leading-relaxed text-ink-secondary">
                {cs.solution}
              </p>
            </CaseStudySection>

            {/* 4. Architecture */}
            <CaseStudySection index="04" title={cs.architectureHeading}>
              <p className="max-w-2xl text-base leading-relaxed text-ink-secondary">
                {cs.architectureIntro}
              </p>

              {cs.diagram && (
                <div className="pt-2">
                  <ArchitectureDiagram kind={cs.diagram} />
                </div>
              )}

              <ul className="divide-y divide-border border-y border-border pt-1">
                {cs.architectureNotes.map((note) => (
                  <li
                    key={note.label}
                    className="grid gap-1.5 py-3.5 sm:grid-cols-[200px_1fr] sm:gap-4"
                  >
                    <span className="font-mono text-xs font-semibold text-ink">
                      {note.label}
                    </span>
                    <span className="text-sm leading-relaxed text-ink-secondary">
                      {note.detail}
                    </span>
                  </li>
                ))}
              </ul>
            </CaseStudySection>

            {/* 5. Key features / Main implementation areas */}
            <CaseStudySection index="05" title={cs.featuresHeading}>
              <div className="grid gap-4 sm:grid-cols-2">
                {cs.features.map((feature) => (
                  <div
                    key={feature.title}
                    className="rounded-[8px] border border-border bg-surface p-4"
                  >
                    <h3 className="font-display text-base font-semibold text-ink">
                      {feature.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                      {feature.description}
                    </p>
                  </div>
                ))}
              </div>
            </CaseStudySection>

            {/* 6. Technology stack */}
            <CaseStudySection index="06" title={cs.techHeading}>
              <div className="divide-y divide-border border-y border-border">
                {cs.techGroups.map((group) => (
                  <div
                    key={group.category}
                    className="grid gap-2 py-3.5 sm:grid-cols-[190px_1fr] sm:items-start sm:gap-4"
                  >
                    <span className="font-mono text-xs text-ink-tertiary uppercase">
                      {group.category}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <Tag key={item}>{item}</Tag>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CaseStudySection>

            {/* 7. Challenges / My contribution */}
            <CaseStudySection index="07" title={cs.secondaryHeading}>
              <ul className="space-y-3">
                {cs.secondaryItems.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-sm leading-relaxed text-ink-secondary sm:text-base"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CaseStudySection>

            {/* 8. What I learned */}
            <CaseStudySection index="08" title="What I learned">
              <ul className="space-y-3">
                {cs.learnings.map((learning) => (
                  <li
                    key={learning}
                    className="flex gap-3 text-sm leading-relaxed text-ink-secondary sm:text-base"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal"
                    />
                    <span>{learning}</span>
                  </li>
                ))}
              </ul>
            </CaseStudySection>
          </>
        ) : (
          <section className="tactile-frame p-6">
            <p className="font-mono text-xs text-ink-tertiary">
              Detailed write-up not yet available.
            </p>
          </section>
        )}

        <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-8">
          <Link
            to="/#projects"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-ink-secondary transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to all projects</span>
          </Link>

          <Link
            to="/#contact"
            className="font-mono text-xs font-medium text-terracotta transition-colors hover:text-terracotta-hover"
          >
            Get in touch →
          </Link>
        </footer>
      </Container>
    </article>
  );
} 