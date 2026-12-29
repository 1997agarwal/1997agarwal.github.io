import React, { useMemo } from 'react';
import { COMMERCIAL_VENTURES } from '../data/portfolioData';
import { VENTURE_STORIES } from '../data/ventureStories';
import { useSite } from '../context/SiteContext';
import ProjectScroller from './ProjectScroller';
import { usePageMeta } from './PageMeta';

// Commercial projects: the shared project reader, fed with the commercial data.
export default function CommercialShowcase() {
  usePageMeta({ title: 'Product Builds', description: 'Six private full-stack platforms built end to end, from problem definition to working product.' });
  const { openContact } = useSite();
  const items = useMemo(
    () =>
      COMMERCIAL_VENTURES.map((v) => {
        const story = VENTURE_STORIES[v.id] || { audience: '', problemDetail: v.problem, solutionDetail: v.solution };
        return {
          id: v.id,
          name: v.name,
          category: v.category,
          stage: v.stage,
          tagline: v.tagline,
          audience: story.audience,
          problem: story.problemDetail,
          solution: story.solutionDetail,
          summary: v.resumeBlurb,
          access: v.access ? `${v.access}. Walkthroughs on request.` : '',
          points: v.surfaces,
          stack: v.stack,
          demoUrl: v.demoUrl,
        };
      }),
    []
  );

  const betaCount = COMMERCIAL_VENTURES.filter((v) => v.stage === 'BETA').length;

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
      <header className="mb-14 max-w-3xl">
        <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-blue-700 dark:text-brand-blue mb-3">
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
          </svg>
          <span>Product builds</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.05] mb-5">
          Six platforms, built end to end.
        </h1>
        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
          End-to-end apps I designed and built on my own to solve real business and consumer problems — {betaCount} in beta, the rest in early alpha. Code is private; live walkthroughs available on request.
        </p>
      </header>
      <ProjectScroller items={items} onRequest={(name) => openContact(`${name} walkthrough`)} />
    </section>
  );
}
