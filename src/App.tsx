/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  FEATURED_PROJECTS,
  type Project,
} from './data/projects';
import { Navbar } from './components/Navbar';
import { ProjectRail } from './components/ProjectRail';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { AvvCaseStudyStory } from './components/AvvCaseStudyStory';
import { ProjectShowcaseBand } from './components/ProjectShowcaseBand';
import { FinalContactSection } from './components/FinalContactSection';
import { CaseStudyDrawer } from './components/CaseStudyDrawer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    null
  );
  const lenisRef = useRef<Lenis | null>(null);

  // Sync Lenis momentum smooth scrolling with GSAP ScrollTrigger
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    // Smooth anchor navigation via Lenis
    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest('a[href^="#"]');
      if (!target) return;
      const hash = target.getAttribute('href');
      if (!hash || hash === '#') return;
      const dest = document.querySelector(hash);
      if (!dest) return;
      e.preventDefault();
      lenis.scrollTo(dest as HTMLElement, { offset: -64 });
    };
    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause Lenis scroll while CaseStudyDrawer is open
  useEffect(() => {
    if (!lenisRef.current) return;
    if (selectedProjectId) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [selectedProjectId]);

  const selectedProject =
    FEATURED_PROJECTS.find((p) => p.id === selectedProjectId) ?? null;

  const avvProject = FEATURED_PROJECTS[0];
  const showcaseProjects = FEATURED_PROJECTS.slice(1);

  const handleOpenCaseStudy = (project: Project) => {
    setSelectedProjectId(project.id);
  };

  const handleNavigateCaseStudy = (direction: 'prev' | 'next') => {
    if (!selectedProjectId) return;
    const idx = FEATURED_PROJECTS.findIndex((p) => p.id === selectedProjectId);
    const safeIdx = idx === -1 ? 0 : idx;
    const nextIdx =
      direction === 'next'
        ? (safeIdx + 1) % FEATURED_PROJECTS.length
        : (safeIdx - 1 + FEATURED_PROJECTS.length) % FEATURED_PROJECTS.length;
    setSelectedProjectId(FEATURED_PROJECTS[nextIdx].id);
  };

  return (
    <div className="min-h-screen bg-white text-[#36454F] flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#0F52BA] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar />
      <ProjectRail />

      <main id="main-content" className="flex-1">
        <HeroSection />
        <AboutSection />
        <ServicesSection />

        <div id="work" className="scroll-mt-16">
          <div className="bg-[#0F52BA] text-white py-14 sm:py-16">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-200">
                  Featured Projects · Scroll Journey
                </p>
                <h2 className="mt-2 font-heading text-[clamp(2.2rem,4vw,3.5rem)] font-bold leading-none text-white">
                  Selected Client Work.
                </h2>
              </div>
              <p className="text-sm font-medium text-blue-100 tabular-nums">
                01 — 08 Featured Case Studies
              </p>
            </div>
          </div>

          <AvvCaseStudyStory
            project={avvProject}
            onViewCaseStudy={handleOpenCaseStudy}
          />

          {showcaseProjects.map((project, index) => (
            <ProjectShowcaseBand
              key={project.id}
              project={project}
              reversed={index % 2 === 1}
              tintBg={index % 2 === 0}
              onViewCaseStudy={handleOpenCaseStudy}
            />
          ))}
        </div>

        <FinalContactSection />
      </main>

      <CaseStudyDrawer
        project={selectedProject}
        onClose={() => setSelectedProjectId(null)}
        onNavigate={handleNavigateCaseStudy}
      />
    </div>
  );
}
