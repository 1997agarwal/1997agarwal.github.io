import React from 'react';
import { Link } from 'react-router-dom';
import { personalInfo } from '../data/portfolioData';

// Copies the email address and confirms it, so visitors don't need to open a mail app.
function CopyEmail() {
  const [copied, setCopied] = React.useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };
  return (
    <button onClick={copy} className="text-cyan-700 dark:text-brand-cyan hover:underline">
      {copied ? 'Email copied ✓' : 'Copy email'}
    </button>
  );
}

export default function Footer({ onOpenContact }) {
  return (
    <footer className="border-t border-surface-border bg-surface-dark/80 py-12 text-xs text-slate-600 dark:text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Brand info */}
          <div className="text-center md:text-left">
            <div className="font-bold text-slate-900 dark:text-white text-base tracking-tight mb-1">
              Harshit Agarwal
            </div>
            <p className="text-slate-600 dark:text-slate-400 max-w-sm">
              Product Manager · Founder · AI Builder. Building Trippy & FixIT.
            </p>
            <p className="text-slate-700 dark:text-slate-300 max-w-sm sm:max-w-none sm:whitespace-nowrap mt-2">
              <span className="font-semibold text-emerald-600 dark:text-emerald-400">Open to roles:</span> Senior PM or co-founder.
            </p>
          </div>

          {/* Nav Links */}
          <div className="flex flex-wrap justify-center gap-6 font-mono text-xs">
            <Link to="/experience" className="hover:text-cyan-700 dark:hover:text-brand-cyan transition-colors">Experience</Link>
            <Link to="/startups" className="hover:text-cyan-700 dark:hover:text-brand-cyan transition-colors">Startups</Link>
            <Link to="/ventures" className="hover:text-cyan-700 dark:hover:text-brand-cyan transition-colors">Commercial Projects</Link>
            <Link to="/open-source" className="hover:text-cyan-700 dark:hover:text-brand-cyan transition-colors">Open Source</Link>
            <Link to="/case-studies" className="hover:text-cyan-700 dark:hover:text-brand-cyan transition-colors">Case Studies</Link>
            <Link to="/about" className="hover:text-cyan-700 dark:hover:text-brand-cyan transition-colors">About</Link>
            <button onClick={onOpenContact} className="text-cyan-700 dark:text-brand-cyan hover:underline">Contact</button>
            <CopyEmail />
          </div>

          {/* Socials & Copyright */}
          <div className="text-center md:text-right font-mono text-xs text-slate-600 dark:text-slate-400">
            <div className="flex flex-wrap justify-center md:justify-end gap-x-3 gap-y-1 mb-2">
              <a href={personalInfo.links.github} target="_blank" rel="noreferrer" className="hover:text-slate-900 dark:hover:text-white">
                GitHub: 1997agarwal
              </a>
              <span>•</span>
              <a href={personalInfo.links.linkedin} target="_blank" rel="noreferrer" className="hover:text-slate-900 dark:hover:text-white">
                LinkedIn: 1997agarwal
              </a>
              <span>•</span>
              <a href={personalInfo.links.medium} target="_blank" rel="noreferrer" className="hover:text-slate-900 dark:hover:text-white">
                Medium: @1997agarwal
              </a>
            </div>
            <div>
              © {new Date().getFullYear()} Harshit Agarwal. Engineered with React + Tailwind.
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}
