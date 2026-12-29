import React from 'react';
import { Link } from 'react-router-dom';
import BackLink from '../components/BackLink';
import {
  TRIPPY_FOUNDER_SPOTLIGHT,
  FIXIT_FOUNDER_SPOTLIGHT,
  USEFOLIO_FOUNDER_SPOTLIGHT,
} from '../data/portfolioData';
import { usePageMeta } from '../components/PageMeta';

const STARTUPS = [
  { s: TRIPPY_FOUNDER_SPOTLIGHT, to: '/startups/trippy', accent: 'text-teal-700 dark:text-teal-300', ring: 'hover:border-teal-400/60' },
  { s: FIXIT_FOUNDER_SPOTLIGHT, to: '/startups/fixit', accent: 'text-cyan-700 dark:text-cyan-300', ring: 'hover:border-cyan-400/60' },
  { s: USEFOLIO_FOUNDER_SPOTLIGHT, to: '/startups/usefolio', accent: 'text-emerald-700 dark:text-emerald-300', ring: 'hover:border-emerald-400/60' },
];

export default function StartupsPage() {
  usePageMeta({
    title: 'Startups',
    description: 'Trippy (Consumer AI travel), FixIT (B2B feedback-to-fix), and Usefolio (MIT open-source consumer FinEd).',
  });
  return (
    <div className="pt-28 md:pt-36 pb-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <BackLink />
        <header className="mt-8 mb-12 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-cyan-700 dark:text-brand-cyan mb-3">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <span>Startups I founded</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight mb-4">
            Three flagship products.
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Products I created from scratch and lead myself: Trippy and FixIT are private early-stage companies, while Usefolio is a live, free app anyone can inspect and use.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {STARTUPS.map(({ s, to, accent, ring }) => (
            <Link key={s.name} to={to} className={`lift-card group glass rounded-3xl p-7 flex flex-col border border-transparent ${ring}`}>
              <div className="flex flex-wrap items-center gap-1.5 mb-5">
                <span className="text-[10px] font-mono px-2 py-0.5 rounded border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400">● {s.stage}</span>
                {s.model && (
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                    s.license
                      ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                      : 'border-surface-border bg-surface-card text-slate-600 dark:text-slate-300'
                  }`}>
                    {s.model}
                  </span>
                )}
              </div>
              <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mb-1.5">{s.category}</div>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 dark:text-white mb-2">{s.name}</h2>
              <p className={`text-sm font-semibold mb-4 ${accent}`}>{s.tagline}</p>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed flex-grow mb-6">{s.mission}</p>
              <span className="text-sm font-semibold text-slate-900 dark:text-white group-hover:text-cyan-700 dark:group-hover:text-brand-cyan transition-colors">
                Open {s.name} <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
