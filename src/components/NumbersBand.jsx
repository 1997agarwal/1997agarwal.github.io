import React from 'react';

// Four large, measured numbers under the hero. Each one states its context and timeframe.
const NUMBERS = [
  { value: '7+', label: 'years building products', sub: 'Fintech, EdTech, logistics and AI' },
  { value: '500K+', label: 'learners on the Tally LMS I launched', sub: '2,000+ partner institutes' },
  { value: '19→60%', label: 'platform adoption at Tally', sub: '2021 – 2024' },
  { value: '150K+', label: 'certified candidates connected to employers', sub: '1,500+ SMB employers, Placement Portal' },
];

export default function NumbersBand() {
  return (
    <section aria-label="At a glance" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <dl className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
        {NUMBERS.map((n) => (
          <div key={n.value} className="border-t border-surface-border pt-6">
            <dt className="sr-only">{n.label}</dt>
            <dd className="m-0">
              <div className="text-4xl sm:text-5xl font-extrabold font-mono tracking-tight text-cyan-700 dark:text-brand-cyan leading-none">{n.value}</div>
              <div className="mt-4 text-sm font-semibold text-slate-900 dark:text-white leading-snug">{n.label}</div>
              <div className="mt-1 text-xs text-slate-600 dark:text-slate-400 leading-snug">{n.sub}</div>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
