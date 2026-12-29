import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import BackLink from '../components/BackLink';
import ProjectScroller from '../components/ProjectScroller';
import { OPEN_SOURCE_TOOLS } from '../data/portfolioData';
import { OPEN_SOURCE_STORIES } from '../data/openSourceStories';
import { usePageMeta } from '../components/PageMeta';

// Open-source projects: the same reader as commercial projects, fed with the open-source data.
export default function OpenSourcePage() {
  usePageMeta({
    title: 'Open Source',
    description: `${OPEN_SOURCE_TOOLS.length} MIT-licensed open-source projects: agentic dev tools, LLM cost control and playful AI experiments.`,
  });

  const items = useMemo(
    () =>
      OPEN_SOURCE_TOOLS.map((t) => {
        const story = OPEN_SOURCE_STORIES[t.id] || { audience: '', problemDetail: t.description, solutionDetail: t.description };
        return {
          id: t.id,
          name: t.name,
          category: t.category,
          license: t.license || 'MIT',
          tagline: t.tagline,
          audience: story.audience,
          problem: story.problemDetail,
          solution: story.solutionDetail,
          description: t.description,
          summary: t.resumeSummary,
          points: t.highlights || [],
          stack: t.stack || [],
          demoUrl: t.demoUrl,
          repoUrl: t.repoUrl,
        };
      }),
    []
  );

  return (
    <div className="pt-28 md:pt-36 pb-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <BackLink />
        <header className="mt-8 mb-14 max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-emerald-700 dark:text-emerald-400 mb-3">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
            <span>Open source</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.05] mb-5">
            {OPEN_SOURCE_TOOLS.length} projects, all MIT licensed.
          </h1>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
            Free tools and AI experiments I built in the open — try them live in your browser, inspect the code, or copy and adapt them for your own work (MIT license).
          </p>
        </header>
        <ProjectScroller items={items} />
        <p className="mt-14 pt-8 border-t border-surface-border text-sm text-slate-600 dark:text-slate-400">
          Also MIT open-source:{' '}
          <Link to="/startups/usefolio" className="font-semibold text-emerald-700 dark:text-emerald-400 hover:underline">
            Usefolio →
          </Link>{' '}
          (featured under Startups as a standalone consumer FinEd product).
        </p>
      </div>
    </div>
  );
}
