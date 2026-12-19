import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Monitor,
  Smartphone,
  X,
} from 'lucide-react';
import { AVV_STORY_CHAPTERS, type Project } from '../data/projects';
import { WebsiteMockup, MobileMockup } from './WebsiteMockup';

interface CaseStudyDrawerProps {
  project: Project | null;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
}

/**
 * Right-side sliding case study sheet inspired by editorial drawer transitions,
 * styled in Vestal Web Solutions' white, #F4F7FB, and blue brand palette.
 */
export function CaseStudyDrawer({
  project,
  onClose,
  onNavigate,
}: CaseStudyDrawerProps) {
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop');

  useEffect(() => {
    setDevice('desktop');
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate('next');
      if (e.key === 'ArrowLeft') onNavigate('prev');
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose, onNavigate]);

  if (!project) return null;

  const isAvv = project.id === 'avv-electrical';

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-title"
    >
      <button
        type="button"
        aria-label="Close case study"
        onClick={onClose}
        className="fixed inset-0 bg-[#1A2430]/55 backdrop-blur-[2px] animate-fade-backdrop"
      />

      <div className="relative z-10 flex h-full w-full max-w-3xl flex-col bg-white shadow-[-24px_0_70px_rgba(30,58,138,0.22)] animate-sheet-in">
        {/* Drawer Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#DDE5F0] px-6 py-5 sm:px-8">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F52BA]">
              Case Study {project.number} · {project.industry}
              {project.location ? `, ${project.location}` : ''}
            </p>
            <h2
              id="drawer-title"
              className="mt-1 font-heading text-2xl sm:text-3xl font-bold text-[#1A2430] truncate"
            >
              {project.name}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#DDE5F0] text-[#36454F] hover:border-[#0F52BA] hover:text-[#0F52BA] transition-colors"
            aria-label="Close case study drawer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-7 sm:px-8">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-semibold text-[#36454F]">
              {project.projectType}
            </span>
            <div className="inline-flex items-center gap-1 rounded-md bg-[#F4F7FB] p-1">
              <button
                type="button"
                onClick={() => setDevice('desktop')}
                className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-semibold transition-colors ${
                  device === 'desktop'
                    ? 'bg-white text-[#0F52BA] shadow-xs'
                    : 'text-[#36454F]'
                }`}
              >
                <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                Desktop
              </button>
              <button
                type="button"
                onClick={() => setDevice('mobile')}
                className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-semibold transition-colors ${
                  device === 'mobile'
                    ? 'bg-white text-[#0F52BA] shadow-xs'
                    : 'text-[#36454F]'
                }`}
              >
                <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                Mobile
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-[#DDE5F0] bg-[#F4F7FB] p-4 sm:p-6">
            {device === 'desktop' ? (
              <WebsiteMockup project={project} variant="showcase" />
            ) : (
              <div className="flex justify-center py-2">
                <MobileMockup project={project} className="w-[244px]" />
              </div>
            )}
          </div>

          <div className="mt-8 space-y-7">
            <div>
              <h3 className="font-heading text-xl font-bold text-[#1A2430]">
                Project Overview
              </h3>
              <p className="mt-2 text-sm sm:text-base leading-7 text-[#36454F]">
                {project.overview}
              </p>
            </div>

            <div>
              <h3 className="font-heading text-xl font-bold text-[#1A2430]">
                Project Requirements
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm leading-6 text-[#36454F]">
                {project.requirements.map((req) => (
                  <li key={req} className="flex items-start gap-2.5">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-[#0F52BA]"
                      aria-hidden="true"
                    />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-1 gap-6 border-t border-[#DDE5F0] pt-6 sm:grid-cols-2">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0F52BA]">
                  Services Delivered
                </h4>
                <ul className="mt-2 space-y-1.5 text-sm text-[#36454F]">
                  {project.services.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0F52BA]">
                  Technologies Used
                </h4>
                <p className="mt-2 text-sm font-medium leading-6 text-[#1A2430]">
                  {project.technologies.join(' · ')}
                </p>
              </div>
            </div>

            {isAvv && (
              <div className="border-t border-[#DDE5F0] pt-6">
                <h3 className="font-heading text-xl font-bold text-[#1A2430]">
                  A–E SEO &amp; AI Visibility Breakdown
                </h3>
                <div className="mt-4 space-y-3">
                  {AVV_STORY_CHAPTERS.map((ch) => (
                    <div
                      key={ch.code}
                      className="rounded-lg border border-[#DDE5F0] bg-[#F4F7FB] p-4"
                    >
                      <h4 className="font-heading text-base font-bold text-[#1E3A8A]">
                        {ch.code}. {ch.title}
                      </h4>
                      <p className="mt-1 text-xs leading-5 text-[#36454F]">
                        {ch.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Drawer Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#DDE5F0] bg-[#F4F7FB] px-6 py-4 sm:px-8">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigate('prev')}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[#DDE5F0] bg-white px-3.5 py-2 text-xs font-semibold text-[#1A2430] hover:border-[#0F52BA] hover:text-[#0F52BA] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Prev
            </button>
            <button
              type="button"
              onClick={() => onNavigate('next')}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[#DDE5F0] bg-white px-3.5 py-2 text-xs font-semibold text-[#1A2430] hover:border-[#0F52BA] hover:text-[#0F52BA] transition-colors"
            >
              Next
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-md bg-[#0F52BA] px-5 py-2 text-xs font-semibold text-white hover:bg-[#1E3A8A] transition-colors whitespace-nowrap"
          >
            Visit Live Website
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
