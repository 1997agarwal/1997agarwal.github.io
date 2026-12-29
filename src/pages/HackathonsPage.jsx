import React from 'react';
import BackLink from '../components/BackLink';
import { HACKATHON_PROJECTS } from '../data/portfolioData';
import { usePageMeta } from '../components/PageMeta';

export default function HackathonsPage() {
  usePageMeta({
    title: 'Hackathons & Team Projects',
    description: 'Joint hackathon builds and team collaborations, linked straight to their shared repositories with full collaborator credit.',
  });

  return (
    <div className="pt-28 md:pt-36 pb-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <BackLink />
        <header className="mt-8 mb-14 max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-violet-600 dark:text-violet-400 mb-3">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span>Hackathons &amp; team projects</span>
          </div>
          <h1 className="text-3xl sm:text-4xl   font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.05] mb-5">
            Built in teams, shipped fast.
          </h1>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
            Team projects built with collaborators under tight hackathon deadlines — linked directly to the shared repository and demo deck.
          </p>
        </header>

        <div className="space-y-8">
          {HACKATHON_PROJECTS.map((p) => (
            <article key={p.id} className="glass rounded-3xl p-8 sm:p-10 border border-surface-border">
              <div className="flex flex-wrap items-center gap-2 mb-5">
                <span className="text-xs font-mono px-2.5 py-0.5 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-700 dark:text-violet-300">
                  Team Hackathon Build
                </span>
                <span className="text-xs font-mono text-slate-600 dark:text-slate-400">{p.event}</span>
                <span className="text-xs font-mono text-slate-600 dark:text-slate-400">· {p.category}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl   font-black tracking-tight text-slate-900 dark:text-white mb-2">
                {p.name}
              </h2>
              <p className="text-base font-semibold text-violet-600 dark:text-violet-400 mb-2">{p.tagline}</p>
              <p className="text-xs font-mono text-slate-600 dark:text-slate-400 mb-6">{p.role}</p>

              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed mb-4 max-w-3xl">
                {p.description}
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-7">
                {p.highlights.map((h) => (
                  <li
                    key={h}
                    className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 bg-slate-900/5 dark:bg-white/5 rounded-2xl px-4 py-3 border border-surface-border"
                  >
                    {h}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-surface-border">
                <div className="flex flex-wrap gap-1.5">
                  {p.stack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-mono px-2.5 py-1 rounded-lg bg-slate-900/5 dark:bg-white/5 text-slate-700 dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  {p.deckUrl && (
                    <a
                      href={p.deckUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-violet-500/30 bg-violet-500/10 text-sm font-semibold text-violet-700 dark:text-violet-300 hover:bg-violet-500/20 transition-colors whitespace-nowrap"
                    >
                      Product &amp; Demo Deck (PDF) <span aria-hidden="true">↗</span>
                    </a>
                  )}
                  <a
                    href={p.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass text-sm font-semibold text-slate-900 dark:text-white hover:text-violet-600 dark:hover:text-violet-400 transition-colors whitespace-nowrap"
                  >
                    View shared repo (ydvabhee/Owlditor) <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
