import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Mail, MessageCircle, Globe } from 'lucide-react';
import { AGENCY_INFO, FOOTER_NAV_LINKS } from '../data/projects';
import { DotMatrixCanvas } from './DotMatrixCanvas';

gsap.registerPlugin(ScrollTrigger);

export function FinalContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const year = new Date().getFullYear();

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.cta-reveal', {
        y: 30,
        opacity: 0,
        duration: 0.72,
        stagger: 0.09,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div id="contact" className="scroll-mt-16">
      <section
        ref={sectionRef}
        aria-labelledby="final-contact-heading"
        className="relative overflow-hidden bg-[#1E3A8A] text-white py-24 sm:py-32"
      >
        {/* Subtle interactive white dot matrix over Dark Blue */}
        <DotMatrixCanvas tone="dark" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="cta-reveal text-xs font-semibold uppercase tracking-[0.16em] text-blue-200">
                Start Your Next Project
              </p>
              <h2
                id="final-contact-heading"
                className="cta-reveal mt-4 font-heading text-[clamp(2.5rem,5.2vw,4.5rem)] font-bold leading-[1.02] text-white text-balance"
              >
                Have an Idea? Let&apos;s Build It Together.
              </h2>
              <p className="cta-reveal mt-6 max-w-xl text-base leading-8 text-blue-100 sm:text-lg">
                Whether you need a new website, an e-commerce platform or better
                online visibility, Vestal Web Solutions is ready to help bring
                your next digital project to life.
              </p>

              <div className="cta-reveal mt-9 flex flex-wrap items-center gap-4">
                <a
                  href={`mailto:${AGENCY_INFO.email}?subject=${encodeURIComponent(
                    'New Website Project Enquiry – Vestal Web Solutions'
                  )}`}
                  className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-md bg-white px-7 py-3 text-sm font-semibold text-[#1E3A8A] transition-all hover:bg-[#F4F7FB] hover:-translate-y-0.5 whitespace-nowrap"
                >
                  Start Your Project
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={AGENCY_INFO.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-md border border-white/40 px-7 py-3 text-sm font-semibold text-white transition-all hover:border-white hover:bg-white/10 hover:-translate-y-0.5 whitespace-nowrap"
                >
                  Contact Us on WhatsApp
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="cta-reveal lg:col-span-5">
              <div className="divide-y divide-white/15 rounded-xl border border-white/20 bg-white/[0.06] backdrop-blur-sm px-6 py-2">
                <a
                  href={AGENCY_INFO.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-4 py-5 transition-opacity hover:opacity-85"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <MessageCircle className="h-5 w-5 shrink-0 text-blue-200" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-blue-200">
                        WhatsApp
                      </p>
                      <p className="mt-0.5 font-heading text-xl font-bold text-white tabular-nums">
                        {AGENCY_INFO.whatsappDisplay}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-blue-200" aria-hidden="true" />
                </a>

                <a
                  href={`mailto:${AGENCY_INFO.email}`}
                  className="flex items-center justify-between gap-4 py-5 transition-opacity hover:opacity-85"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <Mail className="h-5 w-5 shrink-0 text-blue-200" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-blue-200">
                        Email
                      </p>
                      <p className="mt-0.5 text-sm sm:text-base font-semibold text-white break-all">
                        {AGENCY_INFO.email}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-blue-200" aria-hidden="true" />
                </a>

                <a
                  href={AGENCY_INFO.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-4 py-5 transition-opacity hover:opacity-85"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <Globe className="h-5 w-5 shrink-0 text-blue-200" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-blue-200">
                        Main Website
                      </p>
                      <p className="mt-0.5 text-sm sm:text-base font-semibold text-white break-all">
                        vestalwebsolutions.netlify.app
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-blue-200" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Brand Footer */}
      <footer className="bg-[#152B68] text-blue-100 border-t border-white/10 pb-14 xl:pb-0">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="md:col-span-5">
              <a
                href={AGENCY_INFO.websiteUrl}
                className="font-heading text-2xl font-bold text-white hover:text-blue-200 transition-colors"
              >
                {AGENCY_INFO.name}
              </a>
              <p className="mt-1.5 text-sm font-medium text-blue-200">
                {AGENCY_INFO.tagline}
              </p>
            </div>

            <div className="md:col-span-7">
              <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                {FOOTER_NAV_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-blue-100/85 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#work"
                    className="font-semibold text-white underline underline-offset-4"
                  >
                    Portfolio
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-2 border-t border-white/15 pt-6 text-xs text-blue-200/80 sm:flex-row sm:items-center sm:justify-between">
            <p>© {year} {AGENCY_INFO.name}. All rights reserved.</p>
            <p>{AGENCY_INFO.tagline}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
