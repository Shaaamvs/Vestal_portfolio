import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { AGENCY_INFO, SERVICES } from '../data/projects';

gsap.registerPlugin(ScrollTrigger);

export function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.services-intro', {
        y: 28,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });

      gsap.utils.toArray<HTMLElement>('.service-row').forEach((row) => {
        const line = row.querySelector('.service-line');
        const num = row.querySelector('.service-num');

        gsap.from(row, {
          y: 36,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: row,
            start: 'top 86%',
            once: true,
          },
        });

        if (line) {
          gsap.fromTo(
            line,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: row,
                start: 'top 90%',
                end: 'top 52%',
                scrub: 0.6,
              },
            }
          );
        }

        if (num) {
          gsap.fromTo(
            num,
            { x: -12 },
            {
              x: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: row,
                start: 'top bottom',
                end: 'top 45%',
                scrub: 0.6,
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      aria-labelledby="services-heading"
      className="bg-[#F4F7FB] py-24 sm:py-32 border-b border-[#DDE5F0] scroll-mt-16 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between pb-12">
          <div className="max-w-2xl">
            <p className="services-intro text-xs font-semibold uppercase tracking-[0.16em] text-[#0F52BA]">
              Our Services
            </p>
            <h2
              id="services-heading"
              className="services-intro mt-3 font-heading text-[clamp(2.4rem,4.4vw,4rem)] font-bold leading-[1.03] text-[#1A2430] text-balance"
            >
              Capabilities Crafted for Modern Growth.
            </h2>
          </div>

          <a
            href={AGENCY_INFO.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="services-intro inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F52BA] hover:text-[#1E3A8A] transition-colors whitespace-nowrap shrink-0"
          >
            Discuss your requirements
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Full-Width Scrolling Editorial Rows with Scroll-Drawn Hairlines */}
        <div>
          {SERVICES.map((service) => (
            <div
              key={service.number}
              className="service-row group relative grid grid-cols-1 gap-4 py-10 sm:py-12 md:grid-cols-12 md:items-center transition-colors duration-200 hover:bg-white/80 md:px-5 -mx-0 md:-mx-5 rounded-md"
            >
              {/* Scroll-Scrubbed Animated Top Rule */}
              <div
                aria-hidden="true"
                className="service-line absolute inset-x-0 top-0 h-[1px] origin-left bg-[#0F52BA]/30"
              />

              <div className="md:col-span-2">
                <span className="service-num inline-block font-heading text-5xl sm:text-6xl font-bold tabular-nums leading-none text-[#0F52BA]/30 transition-colors duration-200 group-hover:text-[#0F52BA]">
                  {service.number}
                </span>
              </div>

              <div className="md:col-span-4">
                <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#1A2430] transition-transform duration-200 group-hover:translate-x-1.5">
                  {service.title}
                </h3>
              </div>

              <div className="md:col-span-6">
                <p className="text-base leading-7 text-[#36454F]">
                  {service.description}
                </p>
                <p className="mt-2.5 text-xs font-semibold uppercase tracking-[0.06em] text-[#0F52BA]">
                  {service.deliverables.join('  ·  ')}
                </p>
              </div>
            </div>
          ))}
          <div className="h-[1px] w-full bg-[#1E3A8A]/15" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
