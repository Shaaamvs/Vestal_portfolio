import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight, MessageCircle } from 'lucide-react';
import { AGENCY_INFO, FEATURED_PROJECTS } from '../data/projects';
import { DotMatrixCanvas } from './DotMatrixCanvas';
import { WebsiteMockup, MobileMockup } from './WebsiteMockup';

gsap.registerPlugin(ScrollTrigger);

const HERO_IDS = ['avv-electrical', 'lario-interiors', 'chennai-chemicals'] as const;

const HEADLINE_WORDS = [
  'We',
  'Build',
  'Digital',
  'Experiences',
  'That',
  'Move',
  'Businesses',
  'Forward.',
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const desktopRef = useRef<HTMLDivElement>(null);
  const mobileRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState<string>(HERO_IDS[0]);

  const previewProjects = FEATURED_PROJECTS.filter((p) =>
    (HERO_IDS as readonly string[]).includes(p.id)
  );
  const activeProject =
    previewProjects.find((p) => p.id === activeId) ?? FEATURED_PROJECTS[0];

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-word', {
        yPercent: 118,
        duration: 0.85,
        stagger: 0.055,
        ease: 'power4.out',
        delay: 0.06,
      });

      gsap.from('.hero-fade', {
        y: 22,
        opacity: 0,
        duration: 0.72,
        stagger: 0.09,
        ease: 'power3.out',
        delay: 0.3,
      });

      // Scroll-linked layered depth separation
      if (copyRef.current) {
        gsap.to(copyRef.current, {
          y: 36,
          opacity: 0.78,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.65,
          },
        });
      }

      if (desktopRef.current) {
        gsap.to(desktopRef.current, {
          y: -48,
          scale: 0.98,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.75,
          },
        });
      }

      if (mobileRef.current) {
        gsap.to(mobileRef.current, {
          y: -92,
          rotate: -2,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.75,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[calc(100svh-64px)] flex-col justify-center overflow-hidden bg-gradient-to-br from-white via-white to-[#F4F7FB] border-b border-[#DDE5F0]"
    >
      <DotMatrixCanvas tone="light" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-[540px] w-[540px] rounded-full bg-[#0F52BA]/[0.06] blur-3xl"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <div ref={copyRef} className="lg:col-span-6">
            <p className="hero-fade text-xs font-semibold uppercase tracking-[0.16em] text-[#0F52BA]">
              Vestal Web Solutions / Digital Experiences
            </p>

            <h1
              id="hero-heading"
              className="mt-5 font-heading text-[clamp(2.7rem,5.3vw,4.85rem)] font-bold leading-[1.01] text-[#1A2430] text-balance"
            >
              <span className="inline-flex flex-wrap gap-x-[0.22em] gap-y-[0.04em]">
                {HEADLINE_WORDS.map((word) => (
                  <span key={word} className="word-mask">
                    <span
                      className={`word-inner hero-word ${
                        word === 'Digital' || word === 'Experiences'
                          ? 'text-[#0F52BA]'
                          : ''
                      }`}
                    >
                      {word}
                    </span>
                  </span>
                ))}
              </span>
            </h1>

            <p className="hero-fade mt-6 max-w-xl text-base leading-7 text-[#36454F] sm:text-[17px]">
              From powerful business websites to e-commerce platforms and search
              visibility, we transform ideas into meaningful digital experiences.
            </p>

            <div className="hero-fade mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#work"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-[#0F52BA] px-7 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#1E3A8A] hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F52BA] focus-visible:ring-offset-2"
              >
                Explore Our Work
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={AGENCY_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border border-[#36454F]/30 bg-white px-7 py-3 text-sm font-semibold text-[#1A2430] transition-all duration-200 hover:border-[#0F52BA] hover:text-[#0F52BA] hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F52BA] focus-visible:ring-offset-2"
              >
                Let&apos;s Talk
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="hero-fade mt-10 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-[#DDE5F0] pt-6 text-sm text-[#36454F]">
              <span className="font-semibold text-[#1E3A8A] tabular-nums">
                8 Featured Case Studies
              </span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span>WordPress &amp; WooCommerce</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span>SEO &amp; AI Visibility</span>
            </div>
          </div>

          {/* Right Layered Desktop + Mobile Mockup Showcase */}
          <div className="hero-fade lg:col-span-6">
            <div className="relative mx-auto max-w-[640px] pb-10 sm:pb-14">
              <div ref={desktopRef} className="group relative z-10 pr-0 sm:pr-14 will-change-transform">
                <WebsiteMockup
                  key={activeProject.id}
                  project={activeProject}
                  variant="hero"
                />
              </div>

              <div
                ref={mobileRef}
                className="relative z-20 mx-auto -mt-10 w-[162px] sm:absolute sm:bottom-0 sm:right-0 sm:mx-0 sm:mt-0 sm:w-[168px] lg:w-[180px] will-change-transform"
              >
                <MobileMockup
                  key={`${activeProject.id}-m`}
                  project={activeProject}
                />
              </div>
            </div>

            <div className="mx-auto mt-2 flex max-w-[640px] flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div
                className="flex flex-wrap items-center gap-1"
                role="tablist"
                aria-label="Preview featured website mockups"
              >
                {previewProjects.map((project) => {
                  const isActive = project.id === activeProject.id;
                  return (
                    <button
                      key={project.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveId(project.id)}
                      className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                        isActive
                          ? 'bg-[#1E3A8A] text-white'
                          : 'bg-[#F4F7FB] text-[#36454F] hover:bg-[#0F52BA]/10 hover:text-[#0F52BA]'
                      }`}
                    >
                      {project.name}
                    </button>
                  );
                })}
              </div>

              <a
                href={activeProject.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F52BA] hover:text-[#1E3A8A] whitespace-nowrap"
              >
                {activeProject.displayUrl}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Scroll Cue */}
        <a
          href="#about"
          aria-label="Scroll to Who We Are"
          className="mt-10 hidden sm:flex w-fit mx-auto flex-col items-center gap-2 text-[#36454F]/70 hover:text-[#0F52BA] transition-colors"
        >
          <span className="relative flex h-[38px] w-[24px] items-start justify-center rounded-full border-2 border-[#0F52BA]/40 pt-1.5">
            <span className="h-[7px] w-[3px] rounded-full bg-[#0F52BA] animate-scroll-wheel" />
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-[0.14em]">
            Scroll
          </span>
        </a>
      </div>
    </section>
  );
}
