import React, { useMemo } from 'react';
import BackLink from '../components/BackLink';
import ProjectScroller from '../components/ProjectScroller';
import { OPEN_SOURCE_TOOLS, HACKATHON_PROJECTS } from '../data/portfolioData';
import { OPEN_SOURCE_STORIES } from '../data/openSourceStories';
import { usePageMeta } from '../components/PageMeta';

// Open-source projects: the same reader as commercial projects, fed with the open-source data.
export default function OpenSourcePage() {
  usePageMeta({
    title: 'Open-Source Projects',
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
          <p className="text-xs font-mono uppercase tracking-widest text-emerald-600 dark:text-emerald-400 mb-3">Open-source projects</p>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.05] mb-5">
            {OPEN_SOURCE_TOOLS.length} projects, all MIT licensed.
          </h1>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
            Agentic dev tools, LLM cost control, and interactive AI experiments. Scroll to read each one, or pick a name from the list.
          </p>
        </header>
        <ProjectScroller items={items} />

        {HACKATHON_PROJECTS.length > 0 && (
          <section id="hackathons" aria-labelledby="hackathons-heading" className="mt-24 pt-16 border-t border-surface-border">
            <p className="text-xs font-mono uppercase tracking-widest text-brand-cyan mb-3">Hackathons &amp; team builds</p>
            <h2 id="hackathons-heading" className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4">
              Collaborative builds
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl mb-10">
              Team projects shipped under hackathon constraints, linked straight to the shared repository with full collaborator credit.
            </p>
            <div className="grid grid-cols-1 gap-6">
              {HACKATHON_PROJECTS.map((p) => (
                <article key={p.id} className="glass rounded-3xl p-7 sm:p-8 border border-surface-border">
                  <div className="flex flex-wrap items-center gap-2 mb-4">
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300">
                      Team Hackathon Build
                    </span>
                    <span className="text-[11px] font-mono text-slate-600 dark:text-slate-400">{p.event}</span>
                    <span className="text-[11px] font-mono text-slate-600 dark:text-slate-400">· {p.category}</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-2">
                    {p.name}
                  </h3>
                  <p className="text-sm font-semibold text-brand-cyan mb-2">{p.tagline}</p>
                  <p className="text-xs font-mono text-slate-600 dark:text-slate-400 mb-4">{p.role}</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-5 max-w-3xl">
                    {p.description}
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-5">
                    {p.highlights.map((h) => (
                      <li key={h} className="text-xs text-slate-700 dark:text-slate-300 bg-slate-900/5 dark:bg-white/5 rounded-xl px-3.5 py-2.5 border border-surface-border">
                        {h}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-surface-border">
                    <div className="flex flex-wrap gap-1.5">
                      {p.stack.map((tech) => (
                        <span key={tech} className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-900/5 dark:bg-white/5 text-slate-700 dark:text-slate-300">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <a
                      href={p.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm font-semibold text-slate-900 dark:text-white hover:text-brand-cyan transition-colors whitespace-nowrap"
                    >
                      View shared repo ↗
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
