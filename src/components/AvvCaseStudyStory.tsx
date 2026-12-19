import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  BarChart3,
  Bot,
  Check,
  FileText,
  Globe,
  MapPin,
  Search,
} from 'lucide-react';
import { AVV_STORY_CHAPTERS, type Project } from '../data/projects';
import { WebsiteMockup, MobileMockup } from './WebsiteMockup';

gsap.registerPlugin(ScrollTrigger);

const CHAPTER_ICONS = [Globe, Search, MapPin, BarChart3, Bot];

interface AvvCaseStudyStoryProps {
  project: Project;
  onViewCaseStudy: (project: Project) => void;
}

export function AvvCaseStudyStory({
  project,
  onViewCaseStudy,
}: AvvCaseStudyStoryProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeCode, setActiveCode] = useState<string>('A');

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (!prefersReduced) {
        gsap.from('.avv-header-item', {
          y: 28,
          opacity: 0,
          duration: 0.72,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        });
      }

      gsap.utils.toArray<HTMLElement>('.avv-chapter-card').forEach((card) => {
        const code = card.dataset.chapterCode ?? 'A';

        ScrollTrigger.create({
          trigger: card,
          start: 'top 55%',
          end: 'bottom 45%',
          onEnter: () => setActiveCode(code),
          onEnterBack: () => setActiveCode(code),
        });

        if (!prefersReduced) {
          gsap.from(card, {
            y: 42,
            opacity: 0,
            duration: 0.72,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 86%',
              once: true,
            },
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const activeIndex = Math.max(
    0,
    AVV_STORY_CHAPTERS.findIndex((c) => c.code === activeCode)
  );
  const activeChapter = AVV_STORY_CHAPTERS[activeIndex];
  const progress = (activeIndex + 1) / AVV_STORY_CHAPTERS.length;

  return (
    <article
      ref={sectionRef}
      id={`project-${project.id}`}
      className="bg-white border-b border-[#DDE5F0] py-20 sm:py-28 scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between border-b border-[#DDE5F0] pb-10">
          <div className="max-w-3xl">
            <p className="avv-header-item text-xs font-semibold uppercase tracking-[0.16em] text-[#0F52BA]">
              Project {project.number} · Flagship Case Study · {project.industry},{' '}
              {project.location}
            </p>
            <h3 className="avv-header-item mt-3 font-heading text-[clamp(2.4rem,4.6vw,4.1rem)] font-bold leading-[1.02] text-[#1A2430] text-balance">
              {project.title}
            </h3>
            <p className="avv-header-item mt-4 max-w-2xl text-base leading-7 text-[#36454F] sm:text-lg">
              {project.overview}
            </p>
          </div>

          <div className="avv-header-item flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onViewCaseStudy(project)}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md border border-[#1E3A8A]/25 bg-white px-5 py-2.5 text-sm font-semibold text-[#1E3A8A] transition-colors hover:border-[#0F52BA] hover:bg-[#F4F7FB] whitespace-nowrap"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              View Case Study
            </button>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-[#0F52BA] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E3A8A] whitespace-nowrap"
            >
              Visit Website
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Sticky Storytelling Split: Anchored Preview Left + Gliding A–E Chapters Right */}
        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Pinned Left Stage */}
          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <div className="relative pb-10 sm:pb-12">
              <div className="group relative z-10 pr-0 sm:pr-14">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F52BA]"
                  aria-label={`Visit live website ${project.displayUrl}`}
                >
                  <WebsiteMockup project={project} variant="hero" />
                </a>
              </div>
              <div className="relative z-20 mx-auto -mt-10 w-[160px] sm:absolute sm:bottom-0 sm:right-0 sm:mx-0 sm:mt-0 sm:w-[168px]">
                <MobileMockup project={project} />
              </div>
            </div>

            {/* Live Active Chapter Indicator Bar */}
            <div className="mt-4 rounded-xl border border-[#DDE5F0] bg-[#F4F7FB] p-5">
              <div className="flex items-center justify-between gap-4">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0F52BA]">
                  Active Chapter — {activeChapter.code}. {activeChapter.title}
                </p>
                <span className="text-xs font-bold tabular-nums text-[#1E3A8A]">
                  {activeIndex + 1} / {AVV_STORY_CHAPTERS.length}
                </span>
              </div>

              <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-[#0F52BA]/15">
                <div
                  className="h-full origin-left bg-[#0F52BA] transition-transform duration-300 ease-out"
                  style={{ transform: `scaleX(${progress})` }}
                />
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {AVV_STORY_CHAPTERS.map((ch) => {
                  const active = ch.code === activeCode;
                  return (
                    <a
                      key={ch.code}
                      href={`#avv-chapter-${ch.code}`}
                      className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-semibold transition-colors ${
                        active
                          ? 'bg-[#0F52BA] text-white'
                          : 'bg-white text-[#36454F] hover:text-[#0F52BA]'
                      }`}
                    >
                      <span>{ch.code}</span>
                      <span className="hidden sm:inline">{ch.title}</span>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Scrolling A–E Storytelling Chapters */}
          <div className="lg:col-span-6 space-y-8">
            {AVV_STORY_CHAPTERS.map((chapter, idx) => {
              const Icon = CHAPTER_ICONS[idx] ?? Globe;
              const isDark = chapter.code === 'E';
              const isActive = chapter.code === activeCode;

              return (
                <div
                  key={chapter.code}
                  id={`avv-chapter-${chapter.code}`}
                  data-chapter-code={chapter.code}
                  className={`avv-chapter-card scroll-mt-28 rounded-xl border p-6 sm:p-8 transition-all duration-300 ${
                    isDark
                      ? 'border-[#1E3A8A] bg-[#1E3A8A] text-white shadow-[0_20px_48px_-20px_rgba(30,58,138,0.45)]'
                      : isActive
                      ? 'border-[#0F52BA] bg-white text-[#1A2430] shadow-[0_20px_46px_-22px_rgba(15,82,186,0.28)]'
                      : 'border-[#DDE5F0] bg-[#F4F7FB]/55 text-[#1A2430]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-md ${
                          isDark
                            ? 'bg-white/15 text-white'
                            : 'bg-[#0F52BA] text-white'
                        }`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span
                        className={`text-xs font-semibold uppercase tracking-[0.14em] ${
                          isDark ? 'text-blue-200' : 'text-[#0F52BA]'
                        }`}
                      >
                        {chapter.label}
                      </span>
                    </div>

                    <span
                      className={`font-heading text-3xl font-bold leading-none ${
                        isDark ? 'text-white/25' : 'text-[#0F52BA]/20'
                      }`}
                    >
                      {chapter.code}
                    </span>
                  </div>

                  <h4
                    className={`mt-5 font-heading text-2xl sm:text-3xl font-bold ${
                      isDark ? 'text-white' : 'text-[#1A2430]'
                    }`}
                  >
                    {chapter.title}
                  </h4>

                  <p
                    className={`mt-3 text-sm sm:text-base leading-7 ${
                      isDark ? 'text-blue-100' : 'text-[#36454F]'
                    }`}
                  >
                    {chapter.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5 text-sm leading-6">
                    {chapter.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <Check
                          className={`mt-1 h-4 w-4 shrink-0 ${
                            isDark ? 'text-blue-200' : 'text-[#0F52BA]'
                          }`}
                          aria-hidden="true"
                        />
                        <span className={isDark ? 'text-white/95' : 'text-[#36454F]'}>
                          {bullet}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div
                    className={`mt-6 border-t pt-4 flex flex-col gap-1 ${
                      isDark ? 'border-white/15' : 'border-[#DDE5F0]'
                    }`}
                  >
                    <p
                      className={`text-xs font-semibold ${
                        isDark ? 'text-white' : 'text-[#1E3A8A]'
                      }`}
                    >
                      {chapter.tools.join('  ·  ')}
                    </p>
                    <p
                      className={`text-xs leading-5 ${
                        isDark ? 'text-blue-100/85' : 'text-[#36454F]'
                      }`}
                    >
                      {chapter.accentNote}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Full Stack Bar */}
        <div className="mt-14 border-t border-[#DDE5F0] pt-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F52BA]">
            Complete Technology Stack
          </p>
          <p className="mt-1.5 text-sm font-semibold text-[#1A2430]">
            {project.technologies.join('  ·  ')}
          </p>
        </div>
      </div>
    </article>
  );
}
