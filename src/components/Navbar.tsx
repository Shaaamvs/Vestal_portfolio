import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AGENCY_INFO, TOP_NAV_LINKS } from '../data/projects';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 16);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? Math.min(1, y / max) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-[#DDE5F0] shadow-[0_2px_18px_rgba(30,58,138,0.06)]'
          : 'bg-white border-b border-[#DDE5F0]/70'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href={AGENCY_INFO.websiteUrl}
          className="font-heading text-xl font-bold tracking-tight text-[#1E3A8A] hover:text-[#0F52BA] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F52BA] focus-visible:ring-offset-2 rounded-sm"
          aria-label="Vestal Web Solutions – Return to Homepage"
        >
          {AGENCY_INFO.name}
        </a>

        {/* Zone 2: 5 concise single-line links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7"
        >
          {TOP_NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="relative py-1 text-sm font-medium text-[#36454F] transition-colors duration-150 hover:text-[#0F52BA] whitespace-nowrap shrink-0 after:absolute after:inset-x-0 after:-bottom-[2px] after:h-[2px] after:origin-left after:scale-x-0 after:bg-[#0F52BA] after:transition-transform after:duration-200 hover:after:scale-x-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F52BA] focus-visible:ring-offset-2 rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden md:inline-flex items-center justify-center rounded-md bg-[#0F52BA] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1E3A8A] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F52BA] focus-visible:ring-offset-2"
          >
            Let&apos;s Talk
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-md text-[#1E3A8A] hover:bg-[#F4F7FB] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F52BA]"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Live Scroll Progress Indicator */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[2px] bg-[#0F52BA]/10 overflow-hidden"
      >
        <div
          className="h-full w-full origin-left bg-[#0F52BA] transition-transform duration-100 ease-out"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-[#DDE5F0] bg-white px-4 pb-5 pt-2 shadow-lg"
        >
          <div className="flex flex-col space-y-0.5">
            {TOP_NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-md px-3 text-base font-medium text-[#36454F] hover:bg-[#F4F7FB] hover:text-[#0F52BA] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="mt-3 border-t border-[#DDE5F0] pt-3">
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#0F52BA] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1E3A8A] transition-colors"
            >
              Let&apos;s Talk
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
