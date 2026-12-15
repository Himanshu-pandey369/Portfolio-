import { ArrowDownRight, Github, Mail } from 'lucide-react';
import { profileConfig } from '@/config/profile';
import { Container } from '@/components/layout/Container';
import { HeroBackdrop } from '@/components/ui/HeroBackdrop';
import { ProfileAvatar } from '@/components/ui/ProfileAvatar';
import { ButtonLink } from '@/components/ui/ButtonLink';

export function HeroSection() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative overflow-x-clip bg-canvas pb-14 sm:pb-20"
    >
      {/* Upper illustrated landscape with layered clouds, rainbow arch, and standalone 3D avatar */}
      <div className="relative h-[260px] w-full sm:h-[320px] md:h-[370px] lg:h-[410px]">
        <HeroBackdrop />

        <div className="pointer-events-none absolute inset-x-0 bottom-[-14px] z-10 flex justify-end px-6 sm:bottom-[-24px] sm:pr-[10%] md:bottom-[-30px] md:pr-[13%] lg:pr-[15%]">
          <ProfileAvatar className="h-[190px] max-w-none sm:h-[235px] md:h-[268px] lg:h-[296px]" />
        </div>
      </div>

      {/* Introduction aligned left cleanly below the illustrated background */}
      <Container size="default" className="relative z-20 pt-10 sm:pt-12 md:pt-14">
        <div className="max-w-2xl space-y-5">
          <div className="space-y-2">
            <p className="font-mono text-sm text-teal">
              Hi, I&rsquo;m
            </p>
            <h1
              id="hero-heading"
              className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl md:text-6xl"
            >
              {profileConfig.name}
            </h1>
          </div>

          <p className="max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg">
            I focus on{' '}
            <span className="font-medium text-ink">full-stack development</span>,{' '}
            <span className="font-medium text-ink">backend engineering</span>, and{' '}
            <span className="font-medium text-ink">AI engineering</span>—building
            thoughtful software from clean interfaces to the systems behind them.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <ButtonLink href={profileConfig.links.github} external variant="primary">
              <Github className="h-4 w-4" />
              <span>GitHub</span>
            </ButtonLink>
            <ButtonLink href="#contact" variant="secondary">
              <Mail className="h-4 w-4" />
              <span>Contact</span>
            </ButtonLink>
            <a
              href="#projects"
              className="group ml-1 inline-flex items-center gap-1 px-2 py-2 font-mono text-xs font-medium text-ink-secondary transition-colors hover:text-ink"
            >
              <span>Browse projects</span>
              <ArrowDownRight className="h-3.5 w-3.5 text-terracotta" />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}