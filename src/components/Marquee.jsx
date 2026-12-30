import React from 'react';
import {
  TRIPPY_FOUNDER_SPOTLIGHT,
  FIXIT_FOUNDER_SPOTLIGHT,
  USEFOLIO_FOUNDER_SPOTLIGHT,
  COMMERCIAL_VENTURES,
  OPEN_SOURCE_TOOLS,
  HACKATHON_PROJECTS,
  CORPORATE_EXPERIENCE,
} from '../data/portfolioData';

const ITEMS = [
  TRIPPY_FOUNDER_SPOTLIGHT.name,
  FIXIT_FOUNDER_SPOTLIGHT.name,
  USEFOLIO_FOUNDER_SPOTLIGHT.name,
  ...COMMERCIAL_VENTURES.map((v) => v.name),
  ...OPEN_SOURCE_TOOLS.map((t) => t.name),
  ...HACKATHON_PROJECTS.map((h) => h.name),
  ...CORPORATE_EXPERIENCE.map((c) => c.company),
];

// Decorative ticker. The list is rendered twice so the loop is seamless.
export default function Marquee() {
  return (
    <div aria-hidden="true" className="overflow-hidden border-y border-surface-border bg-surface-card/50 py-5">
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
        {[...ITEMS, ...ITEMS].map((name, i) => (
          <span key={i} className="flex items-center gap-10 text-sm font-mono font-semibold text-slate-600 dark:text-slate-400">
            <span>{name}</span>
            <span className="text-cyan-700 dark:text-brand-cyan">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
