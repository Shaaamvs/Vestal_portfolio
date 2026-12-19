import { useState } from 'react';
import { Lock, Phone, ShoppingBag, Menu, Globe } from 'lucide-react';
import type { Project } from '../data/projects';

interface BrowserMockupProps {
  project: Project;
  variant?: 'hero' | 'showcase' | 'compact';
  className?: string;
}

export function WebsiteMockup({
  project,
  variant = 'showcase',
  className = '',
}: BrowserMockupProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const { mockupTheme, image, displayUrl, name } = project;
  const isHero = variant === 'hero';
  const isCompact = variant === 'compact';

  return (
    <div
      className={`overflow-hidden rounded-lg border border-[#DDE5F0] bg-white ${
        isHero
          ? 'shadow-[0_28px_64px_-18px_rgba(30,58,138,0.28)]'
          : isCompact
          ? 'shadow-[0_8px_22px_-12px_rgba(30,58,138,0.16)]'
          : 'shadow-[0_22px_50px_-18px_rgba(30,58,138,0.22)]'
      } ${className}`}
      role="img"
      aria-label={`Desktop website preview for ${name} (${displayUrl})`}
    >
      {/* Browser Chrome */}
      <div className="flex items-center justify-between gap-2 border-b border-[#DDE5F0] bg-[#F4F7FB] px-3 py-2">
        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#CBD5E1]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#CBD5E1]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#CBD5E1]" />
        </div>
        <div className="flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded border border-[#DDE5F0] bg-white px-2.5 py-0.5 text-[11px] text-[#36454F] max-w-[74%]">
          <Lock className="h-2.5 w-2.5 shrink-0 text-[#0F52BA]" aria-hidden="true" />
          <span className="truncate font-medium">{displayUrl}</span>
        </div>
        <span className="w-8 text-right text-[10px] font-semibold uppercase tracking-wider text-[#0F52BA] shrink-0 hidden sm:inline">
          Live
        </span>
      </div>

      {/* Simulated Header */}
      <div
        className="flex items-center justify-between gap-3 border-b border-slate-100 bg-white px-4"
        style={{ height: isCompact ? '30px' : '38px' }}
      >
        <div className="flex items-center gap-2 min-w-0">
          <span className="h-2.5 w-2.5 shrink-0 rounded-[2px] bg-[#0F52BA]" aria-hidden="true" />
          <span className="font-heading text-[11px] font-bold uppercase tracking-wide text-[#1E3A8A] truncate">
            {name}
          </span>
        </div>

        <div className="hidden sm:flex items-center gap-3.5 text-[9.5px] font-medium text-[#36454F]/75 shrink-0">
          {mockupTheme.navItems.slice(0, isCompact ? 4 : 5).map((item) => (
            <span key={item} className="whitespace-nowrap">
              {item}
            </span>
          ))}
        </div>

        <span className="rounded bg-[#0F52BA] px-2.5 py-0.5 text-[9px] font-semibold text-white whitespace-nowrap shrink-0">
          {mockupTheme.isStore ? 'Shop' : 'Enquire'}
        </span>
      </div>

      {/* Real Full-Color Project Photograph */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F4F7FB]">
        {!imgFailed ? (
          <img
            src={image}
            alt={`${name} – ${project.industry}`}
            referrerPolicy="no-referrer"
            loading={isHero ? 'eager' : 'lazy'}
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.035]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-[#1E3A8A] p-6 text-center text-white">
            <Globe className="h-8 w-8 text-blue-200" aria-hidden="true" />
            <p className="mt-2 font-heading text-lg font-bold">{name}</p>
            <p className="text-xs text-blue-200">{displayUrl}</p>
          </div>
        )}

        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B1B3B]/85 via-[#0B1B3B]/35 to-transparent px-4 pb-3.5 pt-12">
          <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-blue-200 truncate">
            {mockupTheme.eyebrow}
          </p>
          <p
            className={`mt-0.5 font-heading font-bold leading-tight text-white line-clamp-1 ${
              isCompact ? 'text-sm' : 'text-base sm:text-lg'
            }`}
          >
            {mockupTheme.headline}
          </p>
        </div>
      </div>

      {/* Feature Highlight Strip */}
      <div className="grid grid-cols-3 divide-x divide-[#DDE5F0] border-t border-[#DDE5F0] bg-white">
        {mockupTheme.highlights.map((label) => (
          <div
            key={label}
            className={`flex items-center justify-center text-center font-medium text-[#36454F] truncate ${
              isCompact ? 'px-1.5 py-2 text-[8.5px]' : 'px-2 py-2.5 text-[10px]'
            }`}
          >
            <span className="truncate">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

interface MobileMockupProps {
  project: Project;
  className?: string;
}

export function MobileMockup({ project, className = '' }: MobileMockupProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const { mockupTheme, image, name } = project;

  return (
    <div
      className={`overflow-hidden rounded-[24px] border-[6px] border-[#1A2430] bg-white shadow-[0_26px_54px_-14px_rgba(30,58,138,0.38)] ${className}`}
      role="img"
      aria-label={`Mobile responsive preview for ${name}`}
    >
      <div className="flex items-center justify-center bg-[#1A2430] pb-1.5 pt-1" aria-hidden="true">
        <div className="h-1 w-11 rounded-full bg-slate-600" />
      </div>

      <div className="flex items-center justify-between border-b border-[#DDE5F0] bg-white px-3 py-2">
        <div className="flex items-center gap-1 min-w-0">
          <span className="h-2 w-2 rounded-[2px] bg-[#0F52BA] shrink-0" aria-hidden="true" />
          <span className="font-heading text-[10px] font-bold uppercase tracking-wide text-[#1E3A8A] truncate">
            {name}
          </span>
        </div>
        {mockupTheme.isStore ? (
          <ShoppingBag className="h-3.5 w-3.5 text-[#36454F] shrink-0" aria-hidden="true" />
        ) : (
          <Menu className="h-3.5 w-3.5 text-[#36454F] shrink-0" aria-hidden="true" />
        )}
      </div>

      <div className="h-28 w-full overflow-hidden bg-[#F4F7FB]">
        {!imgFailed ? (
          <img
            src={image}
            alt={`${name} mobile preview`}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover object-center"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[#1E3A8A] text-white text-xs font-semibold">
            {name}
          </div>
        )}
      </div>

      <div className="bg-[#F4F7FB] p-3">
        <span className="block text-[7.5px] font-semibold uppercase tracking-wider text-[#0F52BA] truncate">
          {mockupTheme.eyebrow}
        </span>
        <p className="mt-1 font-heading text-[11.5px] font-bold leading-[1.15] text-[#1A2430] line-clamp-2">
          {mockupTheme.headline}
        </p>
        <div className="mt-2.5 flex items-center gap-1.5">
          <span className="flex-1 rounded bg-[#0F52BA] py-1.5 text-center text-[8.5px] font-semibold text-white">
            {mockupTheme.primaryCta}
          </span>
          <span className="inline-flex h-6 w-6 items-center justify-center rounded border border-[#DDE5F0] bg-white text-[#1E3A8A] shrink-0">
            <Phone className="h-2.5 w-2.5" aria-hidden="true" />
          </span>
        </div>
      </div>

      <div className="divide-y divide-slate-100 bg-white px-3 py-1">
        {mockupTheme.highlights.slice(0, 2).map((item) => (
          <div key={item} className="flex items-center justify-between py-1.5 text-[8.5px] font-medium text-[#36454F]">
            <span className="truncate">{item}</span>
            <span className="text-[#0F52BA]" aria-hidden="true">→</span>
          </div>
        ))}
      </div>

      <div className="flex justify-center bg-white pb-2 pt-1" aria-hidden="true">
        <div className="h-1 w-12 rounded-full bg-slate-200" />
      </div>
    </div>
  );
}
