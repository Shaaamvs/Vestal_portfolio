import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AGENCY_INFO } from '../data/projects';

gsap.registerPlugin(ScrollTrigger);

const MARQUEE_PHRASES = [
  'Website Development',
  'WordPress & WooCommerce',
  'Technical SEO',
  'Local Search Visibility',
  'AI Discovery',
  'Responsive Experiences',
];

const STATEMENT =
  'Vestal Web Solutions is a digital solutions agency focused on website development, e-commerce solutions and digital visibility. We combine creative thinking, modern web technologies and search optimisation to help businesses establish a stronger online presence.';

const HIGHLIGHT_WORDS = new Set([
  'website',
  'development,',
  'e-commerce',
  'solutions',
  'digital',
  'visibility.',
  'search',
  'optimisation',
]);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.about-heading-rise', {
        y: 36,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });

      // Scroll-scrubbed word-by-word illumination
      gsap.fromTo(
        '.about-scrub-word',
        { opacity: 0.2 },
        {
          opacity: 1,
          stagger: 0.04,
          ease: 'none',
          scrollTrigger: {
            trigger: '.about-scrub-copy',
            start: 'top 84%',
            end: 'bottom 58%',
            scrub: 0.65,
          },
        }
      );

      // Subtle scroll-linked horizontal velocity push on the blue band
      if (marqueeRef.current) {
        gsap.to(marqueeRef.current, {
          xPercent: -8,
          ease: 'none',
          scrollTrigger: {
            trigger: marqueeRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const words = STATEMENT.split(' ');

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="about-heading"
      className="bg-white scroll-mt-16 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="about-heading-rise text-xs font-semibold uppercase tracking-[0.16em] text-[#0F52BA]">
              Who We Are
            </p>
            <h2
              id="about-heading"
              className="about-heading-rise mt-4 font-heading text-[clamp(2.5rem,4.6vw,4.2rem)] font-bold leading-[1.02] text-[#1A2430] text-balance"
            >
              {AGENCY_INFO.tagline}
            </h2>
          </div>

          <div className="lg:col-span-7">
            <p className="about-scrub-copy text-xl leading-[1.6] font-normal text-[#1A2430] sm:text-2xl lg:text-[26px]">
              {words.map((word, idx) => (
                <span
                  key={`${word}-${idx}`}
                  className={`about-scrub-word inline-block mr-[0.26em] transition-colors ${
                    HIGHLIGHT_WORDS.has(word.toLowerCase())
                      ? 'font-semibold text-[#0F52BA]'
                      : 'text-[#36454F]'
                  }`}
                >
                  {word}
                </span>
              ))}
            </p>
          </div>
        </div>
      </div>

      {/* Scroll Transition Band Introducing Our Services */}
      <div
        aria-hidden="true"
        className="w-full overflow-hidden border-y border-[#1E3A8A] bg-[#1E3A8A] py-5 text-white"
      >
        <div ref={marqueeRef} className="w-max">
          <div className="flex w-max items-center gap-12 animate-marquee-slow">
            {[...MARQUEE_PHRASES, ...MARQUEE_PHRASES, ...MARQUEE_PHRASES].map(
              (phrase, idx) => (
                <div
                  key={`${phrase}-${idx}`}
                  className="flex items-center gap-12 whitespace-nowrap"
                >
                  <span className="font-heading text-xl sm:text-2xl font-semibold uppercase tracking-[0.06em]">
                    {phrase}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-300/80" />
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
