import React from 'react';
import { personalInfo } from '../data/portfolioData';

// Questions a recruiter or hiring manager usually asks. Each answer uses only facts from the portfolio data.
const QUESTIONS = [
  {
    q: 'What roles are you looking for?',
    a: 'Senior Product Manager roles in B2B fintech, enterprise SaaS and AI products. I am also open to co-founder roles on the products I am building.',
  },
  {
    q: 'Why hire a PM who also founds startups?',
    a: 'I have shipped inside large companies, at Tekion and Tally, and I have also built three flagship products end to end myself — Trippy, FixIT and Usefolio. I have seen the full loop from discovery to launch, not just one part of it.',
  },
  {
    q: 'What is your most measurable result?',
    a: 'At Tally I launched the learning platform and grew adoption from 19% to 60%, across 500K+ learners and 2,000+ partner institutes.',
  },
  {
    q: 'How do you work with engineering and design?',
    a: 'I write the PRDs, API schemas and data contracts, then run the cross-functional team. At Tally that meant 14+ engineers, UX designers and academic heads across 8 quarterly releases.',
  },
  {
    q: 'Where are you based?',
    a: 'Bengaluru, India, and open to global remote roles.',
  },
  {
    q: 'How can I reach you?',
    a: `Use "Get in touch" on this page, email ${personalInfo.email}, or message me on LinkedIn.`,
  },
];

export default function FAQ() {
  return (
    <section aria-labelledby="faq-heading" className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
      <p className="text-xs font-mono uppercase tracking-widest text-cyan-700 dark:text-brand-cyan mb-3">FAQ</p>
      <h2 id="faq-heading" className="text-2xl sm:text-3xl   font-extrabold tracking-tight text-slate-900 dark:text-white mb-10">
        Frequently asked questions
      </h2>
      <div className="divide-y divide-surface-border border-y border-surface-border">
        {QUESTIONS.map((item) => (
          <details key={item.q} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-base font-semibold text-slate-900 dark:text-white">
              {item.q}
              <span aria-hidden="true" className="text-cyan-700 dark:text-brand-cyan text-xl transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
