import React from 'react';
import { TESTIMONIALS } from '../data/portfolioData';

// Recommendations from LinkedIn, shown as quote cards. Renders nothing until
// TESTIMONIALS in portfolioData.js has entries, so the section never appears empty.
export default function Testimonials() {
  if (!TESTIMONIALS.length) return null;
  return (
    <section aria-labelledby="testimonials-heading" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <p className="text-xs font-mono uppercase tracking-widest text-cyan-700 dark:text-brand-cyan mb-3">Recommendations</p>
      <h2 id="testimonials-heading" className="text-2xl sm:text-3xl   font-extrabold tracking-tight text-slate-900 dark:text-white mb-10">
        What colleagues say
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {TESTIMONIALS.map((t) => (
          <figure key={t.name} className="glass rounded-2xl p-6 flex flex-col">
            <blockquote className="text-sm leading-relaxed text-slate-700 dark:text-slate-300 flex-grow">
              “{t.quote}”
            </blockquote>
            <figcaption className="mt-5 pt-4 border-t border-surface-border text-sm">
              <div className="font-semibold text-slate-900 dark:text-white">{t.name}</div>
              <div className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                {t.title}{t.company ? ` · ${t.company}` : ''}
              </div>
              {t.relationship && (
                <div className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">{t.relationship}</div>
              )}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
