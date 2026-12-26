import React from 'react';
import { useSite } from '../context/SiteContext';

// Final call to action: every visitor who reads to the bottom gets a clear next step.
export default function ClosingCTA() {
  const { openContact, openResume } = useSite();

  return (
    <section aria-labelledby="closing-heading" className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <p className="text-xs font-mono uppercase tracking-widest text-cyan-700 dark:text-brand-cyan mb-3">Next step</p>
      <h2 id="closing-heading" className="text-2xl sm:text-3xl   font-extrabold tracking-tight text-slate-900 dark:text-white mb-4">
        Let's talk product, startups or AI.
      </h2>
      <p className="text-slate-600 dark:text-slate-400 mb-5">Tell me what you're building or hiring for.</p>
      <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass text-xs font-medium text-slate-700 dark:text-slate-300 mb-8">
        <span className="relative flex w-2 h-2">
          <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
          <span className="relative inline-flex rounded-full w-2 h-2 bg-emerald-500" />
        </span>
        Open to senior PM or co-founder roles
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          onClick={() => openContact()}
          className="px-6 py-3.5 rounded-xl bg-brand-cyan hover:bg-cyan-400 text-slate-950 font-semibold text-sm shadow-xl shadow-cyan-500/25"
        >
          Get in touch →
        </button>
        <button
          onClick={() => openResume('quick')}
          className="px-6 py-3.5 rounded-xl glass text-slate-900 dark:text-white font-medium text-sm"
        >
          View resume
        </button>
      </div>
    </section>
  );
}
