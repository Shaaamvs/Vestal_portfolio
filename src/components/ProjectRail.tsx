import { useEffect, useState } from 'react';
import { FEATURED_PROJECTS } from '../data/projects';

export function ProjectRail() {
  const [activeId, setActiveId] = useState<string>(FEATURED_PROJECTS[0].id);
  const [inShowcase, setInShowcase] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const workEl = document.getElementById('work');
      if (workEl) {
        const rect = workEl.getBoundingClientRect();
        setInShowcase(
          rect.top < window.innerHeight * 0.5 &&
            rect.bottom > window.innerHeight * 0.25
        );
      }

      const probe = window.scrollY + window.innerHeight * 0.42;
      let current = FEATURED_PROJECTS[0].id;
      for (const p of FEATURED_PROJECTS) {
        const el = document.getElementById(`project-${p.id}`);
        if (el && el.offsetTop <= probe) {
          current = p.id;
        }
      }
      setActiveId(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const activeIndex = Math.max(
    0,
    FEATURED_PROJECTS.findIndex((p) => p.id === activeId)
  );
  const ratio = (activeIndex + 1) / FEATURED_PROJECTS.length;

  return (
    <>
      {/* Desktop Fixed Vertical Project Navigation */}
      <aside
        aria-label="Featured projects quick navigation"
        className={`fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 xl:flex flex-col items-end gap-2 transition-opacity duration-300 ${
          inShowcase ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="rounded-lg border border-[#DDE5F0] bg-white/92 backdrop-blur-md p-3 shadow-[0_12px_32px_-12px_rgba(30,58,138,0.18)]">
          <div className="mb-2 flex items-center justify-between gap-4 border-b border-[#DDE5F0] pb-2">
            <span className="font-heading text-[11px] font-semibold uppercase tracking-[0.1em] text-[#1E3A8A]">
              Projects
            </span>
            <span className="text-[11px] font-semibold text-[#0F52BA] tabular-nums">
              {String(activeIndex + 1).padStart(2, '0')} / {String(FEATURED_PROJECTS.length).padStart(2, '0')}
            </span>
          </div>

          <div className="mb-2.5 h-[2px] w-full bg-[#0F52BA]/15 overflow-hidden rounded-full">
            <div
              className="h-full origin-left bg-[#0F52BA] transition-transform duration-300"
              style={{ transform: `scaleX(${ratio})` }}
            />
          </div>

          <nav className="flex flex-col gap-0.5">
            {FEATURED_PROJECTS.map((project) => {
              const isActive = project.id === activeId;
              return (
                <a
                  key={project.id}
                  href={`#project-${project.id}`}
                  aria-current={isActive ? 'location' : undefined}
                  className={`flex items-center justify-between gap-3 rounded px-2 py-1 text-[11px] transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-[#0F52BA] text-white font-semibold'
                      : 'text-[#36454F] hover:bg-[#F4F7FB] hover:text-[#0F52BA]'
                  }`}
                >
                  <span className="tabular-nums opacity-85">{project.number}</span>
                  <span>{project.shortName}</span>
                </a>
              );
            })}
          </nav>
        </div>
      </aside>

      {/* Mobile Compact Bottom Progress Strip (stays well under 15% viewport height) */}
      <div
        aria-label="Mobile project progress navigation"
        className={`fixed inset-x-0 bottom-0 z-30 xl:hidden border-t border-[#DDE5F0] bg-white/95 backdrop-blur-md px-3 py-2 transition-transform duration-300 ${
          inShowcase ? 'translate-y-0' : 'translate-y-full pointer-events-none'
        }`}
      >
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          {FEATURED_PROJECTS.map((project) => {
            const isActive = project.id === activeId;
            return (
              <a
                key={project.id}
                href={`#project-${project.id}`}
                className={`inline-flex shrink-0 items-center gap-1 rounded px-2.5 py-1.5 text-[11px] font-semibold transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-[#0F52BA] text-white'
                    : 'bg-[#F4F7FB] text-[#36454F]'
                }`}
              >
                <span className="tabular-nums">{project.number}</span>
                <span className="hidden sm:inline">{project.shortName}</span>
              </a>
            );
          })}
        </div>
      </div>
    </>
  );
}
