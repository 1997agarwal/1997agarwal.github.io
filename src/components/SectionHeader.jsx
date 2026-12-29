import React from 'react';

const ACCENTS = {
  cyan: 'bg-brand-cyan/10 border-brand-cyan/30 text-cyan-700 dark:text-brand-cyan',
  emerald: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-400',
  amber: 'bg-amber-500/10 border-amber-500/30 text-amber-800 dark:text-amber-400',
  slate: 'bg-slate-200/80 dark:bg-white/5 border-slate-300 dark:border-white/10 text-slate-700 dark:text-slate-300',
};

export default function SectionHeader({ eyebrow, title, subtitle, accent = 'cyan', icon = null }) {
  return (
    <div className="text-center max-w-3xl mx-auto mb-8 md:mb-10">
      <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-mono mb-4 ${ACCENTS[accent]}`}>
        {icon}
        <span>{eyebrow}</span>
      </div>
      <h2 className="text-2xl sm:text-3xl   font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">{subtitle}</p>
      )}
    </div>
  );
}
