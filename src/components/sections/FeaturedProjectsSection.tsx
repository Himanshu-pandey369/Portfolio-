import { motion } from 'framer-motion';
import { ArrowUpRight, Github, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';
import { featuredProjects } from '@/data/projects';
import { Container } from '@/components/layout/Container';
import { Tag } from '@/components/ui/Tag';
import { ProjectSpecimen } from '@/components/ui/ProjectSpecimen';
import { SectionHeading } from '@/components/sections/SectionHeading';

export function FeaturedProjectsSection() {
  return (
    <section id="projects" aria-labelledby="featured-projects-heading" className="py-12 sm:py-16">
      <Container size="default">
        <SectionHeading
          id="featured-projects-heading"
          index="01 / Featured Work"
          title="Featured Projects"
          subtitle="Selected builds with dedicated case-study pages."
        />

        <div className="space-y-8">
          {featuredProjects.map((project, idx) => {
            const reverse = idx % 2 === 1;
            const visibleStack = project.stack.slice(0, 4);

            return (
              <motion.article
                key={project.slug}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="tactile-frame group p-5 hover:border-border-ink sm:p-7"
              >
                <div
                  className={`grid items-center gap-6 md:grid-cols-12 md:gap-8 ${
                    reverse ? 'md:[&>*:first-child]:order-2' : ''
                  }`}
                >
                  <div className="md:col-span-5">
                    {project.route ? (
                      <Link
                        to={project.route}
                        aria-label={`Read ${project.title} case study`}
                        className="block rounded-[8px] transition-transform duration-150 group-hover:scale-[1.01]"
                      >
                        <ProjectSpecimen slug={project.slug} />
                      </Link>
                    ) : (
                      <ProjectSpecimen slug={project.slug} />
                    )}
                  </div>

                  <div className="flex flex-col justify-between space-y-5 md:col-span-7">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <Tag tone="terracotta">Featured</Tag>
                        <span className="font-mono text-xs text-ink-tertiary">
                          0{idx + 1}
                        </span>
                      </div>

                      <h3 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                        {project.route ? (
                          <Link
                            to={project.route}
                            className="transition-colors hover:text-terracotta"
                          >
                            {project.title}
                          </Link>
                        ) : (
                          project.title
                        )}
                      </h3>

                      <p className="max-w-lg text-sm leading-relaxed text-ink-secondary sm:text-base">
                        {project.description ?? project.tagline}
                      </p>

                      {project.role && (
                        <p className="border-l-2 border-teal pl-3 font-mono text-xs text-ink-secondary">
                          {project.role}
                        </p>
                      )}

                      {visibleStack.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {visibleStack.map((tech) => (
                            <Tag key={tech}>{tech}</Tag>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                      {project.route && (
                        <Link
                          to={project.route}
                          className="tactile-interactive inline-flex items-center gap-2 bg-surface px-4 py-2 text-sm font-medium text-ink hover:bg-muted"
                        >
                          <span>Read case study</span>
                          <ArrowUpRight className="h-4 w-4 text-terracotta transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </Link>
                      )}

                      <div className="flex flex-wrap items-center gap-4">
                        {project.links.live && (
                          <a
                            href={project.links.live}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-ink-secondary transition-colors hover:text-teal"
                          >
                            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Live demo</span>
                          </a>
                        )}
                        {project.links.github && (
                          <a
                            href={project.links.github}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-ink-secondary transition-colors hover:text-ink"
                          >
                            <Github className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>GitHub</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}