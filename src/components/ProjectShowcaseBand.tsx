import { useEffect, useRef, useState, type PointerEvent } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, FileText } from 'lucide-react';
import type { Project } from '../data/projects';
import { WebsiteMockup, MobileMockup } from './WebsiteMockup';
import { HighlightedText } from './HighlightedText';

gsap.registerPlugin(ScrollTrigger);

interface ProjectShowcaseBandProps {
  project: Project;
  reversed?: boolean;
  tintBg?: boolean;
  onViewCaseStudy: (project: Project) => void;
}

export function ProjectShowcaseBand({
  project,
  reversed = false,
  tintBg = false,
  onViewCaseStudy,
}: ProjectShowcaseBandProps) {
  const bandRef = useRef<HTMLElement>(null);
  const desktopRef = useRef<HTMLDivElement>(null);
  const mobileRef = useRef<HTMLDivElement>(null);
  const numRef = useRef<HTMLSpanElement>(null);

  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0, visible: false });

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced || !bandRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.proj-copy', {
        y: 34,
        opacity: 0,
        duration: 0.78,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: bandRef.current,
          start: 'top 76%',
          once: true,
        },
      });

      // Scroll-scrubbed clip-path curtain reveal + subtle 3D tilt settle
      if (desktopRef.current) {
        gsap.fromTo(
          desktopRef.current,
          {
            clipPath: 'inset(10% 0% 0% 0% round 10px)',
            rotateX: 4,
            y: 34,
          },
          {
            clipPath: 'inset(0% 0% 0% 0% round 10px)',
            rotateX: 0,
            y: -24,
            ease: 'none',
            scrollTrigger: {
              trigger: bandRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.85,
            },
          }
        );
      }

      if (mobileRef.current) {
        gsap.fromTo(
          mobileRef.current,
          { y: 60 },
          {
            y: -58,
            ease: 'none',
            scrollTrigger: {
              trigger: bandRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.85,
            },
          }
        );
      }

      if (numRef.current) {
        gsap.fromTo(
          numRef.current,
          { x: -18 },
          {
            x: 10,
            ease: 'none',
            scrollTrigger: {
              trigger: bandRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.75,
            },
          }
        );
      }
    }, bandRef);

    return () => ctx.revert();
  }, []);

  const handleStageMove = (e: PointerEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCursorPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      visible: true,
    });
  };

  return (
    <article
      ref={bandRef}
      id={`project-${project.id}`}
      className={`border-b border-[#DDE5F0] py-24 sm:py-32 scroll-mt-16 overflow-hidden ${
        tintBg ? 'bg-[#F4F7FB]' : 'bg-white'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Editorial Copy Column */}
          <div
            className={`lg:col-span-5 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}
          >
            <div className="proj-copy flex items-baseline gap-4">
              <span
                ref={numRef}
                className="inline-block font-heading text-6xl sm:text-7xl font-bold tabular-nums leading-none text-[#0F52BA]/22 will-change-transform"
              >
                {project.number}
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F52BA]">
                {project.industry}
                {project.location ? ` · ${project.location}` : ''}
              </span>
            </div>

            <h3 className="proj-copy mt-4 font-heading text-[clamp(2.25rem,3.9vw,3.5rem)] font-bold leading-[1.03] text-[#1A2430]">
              {project.name}
            </h3>

            <p className="proj-copy mt-5 text-base leading-7 text-[#36454F]">
              <HighlightedText
                text={project.shortDescription}
                keywords={project.keywords}
              />
            </p>

            <div className="proj-copy mt-7 space-y-3 border-t border-[#DDE5F0] pt-5 text-sm">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#1E3A8A]">
                  Services Delivered
                </p>
                <p className="mt-1 text-[#36454F]">
                  {project.services.join(' · ')}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#1E3A8A]">
                  Technology
                </p>
                <p className="mt-1 font-medium text-[#1A2430]">
                  {project.technologies.join(' · ')}
                </p>
              </div>
            </div>

            <div className="proj-copy mt-8 flex flex-wrap items-center gap-3">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-[#0F52BA] px-6 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#1E3A8A] hover:-translate-y-0.5 whitespace-nowrap"
              >
                Visit Website
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => onViewCaseStudy(project)}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md border border-[#1E3A8A]/25 bg-white px-5 py-2.5 text-sm font-semibold text-[#1E3A8A] transition-colors hover:border-[#0F52BA] hover:bg-[#F4F7FB] whitespace-nowrap"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                View Case Study
              </button>
            </div>
          </div>

          {/* Large Desktop + Mobile Mockup Column with Curtain Reveal & Cursor Badge */}
          <div
            className={`lg:col-span-7 [perspective:1200px] ${
              reversed ? 'lg:order-1' : 'lg:order-2'
            }`}
          >
            <div className="relative mx-auto max-w-[680px] pb-10 sm:pb-12">
              <div
                ref={desktopRef}
                className={`group relative z-10 will-change-transform ${
                  reversed ? 'sm:pl-14' : 'sm:pr-14'
                }`}
              >
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onPointerMove={handleStageMove}
                  onPointerLeave={() =>
                    setCursorPos((p) => ({ ...p, visible: false }))
                  }
                  className="relative block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F52BA]"
                  aria-label={`Visit live website for ${project.name}`}
                >
                  <WebsiteMockup project={project} variant="showcase" />

                  {/* Pointer-following floating action indicator on desktop */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute z-30 hidden lg:inline-flex items-center gap-1 rounded-md bg-[#0F52BA] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-white shadow-lg transition-opacity duration-150 ${
                      cursorPos.visible ? 'opacity-100' : 'opacity-0'
                    }`}
                    style={{
                      left: `${cursorPos.x + 14}px`,
                      top: `${cursorPos.y + 14}px`,
                    }}
                  >
                    Visit Live
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </a>
              </div>

              <div
                ref={mobileRef}
                className={`relative z-20 mx-auto -mt-10 w-[160px] sm:absolute sm:bottom-0 sm:mx-0 sm:mt-0 sm:w-[168px] lg:w-[180px] will-change-transform ${
                  reversed ? 'sm:left-0' : 'sm:right-0'
                }`}
              >
                <MobileMockup project={project} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
