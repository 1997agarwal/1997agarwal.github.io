import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { personalInfo } from '../data/portfolioData';

const NAV_LINKS = [
  { name: 'Work Experience', to: '/work-experience', match: ['/work-experience'] },
  { name: 'Startups', to: '/startups', match: ['/startups'] },
  { name: 'Product Builds', to: '/product-builds', match: ['/product-builds'] },
  { name: 'Open Source', to: '/open-source', match: ['/open-source'] },
  { name: 'Hackathons', to: '/hackathons', match: ['/hackathons'], desc: 'Team builds & demo deck' },
  { name: 'Case Studies', to: '/case-studies', match: ['/case-studies'], desc: 'PRDs & product docs' },
  { name: 'About', to: '/about', match: ['/about'], desc: 'Bio, awards & credentials' },
];

// Mobile menu groups the same links: what to look at, and the background pages.
const MOBILE_GROUPS = [
  { label: 'Work', links: NAV_LINKS.slice(0, 4) },
  { label: 'More', links: NAV_LINKS.slice(4) },
];

// Desktop shows the four core sections inline; Hackathons, Case Studies and About live inside More ▾.
const DESKTOP_LINKS = NAV_LINKS.slice(0, 4);
const MORE_LINKS = NAV_LINKS.slice(4);

const isActive = (pathname, match) =>
  match.some((m) => pathname === m || pathname.startsWith(`${m}/`));

export default function Navbar({ onOpenContact, onOpenResume }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef(null);
  const { pathname } = useLocation();
  const isMoreActive = MORE_LINKS.some((link) => isActive(pathname, link.match));
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    }
    return 'dark';
  });

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    if (next === 'dark') {
      document.documentElement.classList.add('dark');
      localStorage.setItem('portfolio-theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('portfolio-theme', 'light');
    }
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus whenever the route changes
  useEffect(() => {
    setMobileMenuOpen(false);
    setMoreOpen(false);
  }, [pathname]);

  // Close More dropdown on outside click or Escape
  useEffect(() => {
    if (!moreOpen) return;
    const handleOutside = (e) => {
      if (moreRef.current && !moreRef.current.contains(e.target)) {
        setMoreOpen(false);
      }
    };
    const handleKey = (e) => {
      if (e.key === 'Escape') setMoreOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [moreOpen]);

  const linkClass = (link, mobile) => {
    const active = isActive(pathname, link.match);
    if (mobile) {
      return `block text-sm font-medium hover:text-cyan-700 dark:hover:text-brand-cyan py-3 border-b border-black/5 dark:border-white/5 ${
        active ? 'text-cyan-700 dark:text-brand-cyan font-semibold' : 'text-slate-700 dark:text-slate-200'
      }`;
    }
    return `text-xs lg:text-sm font-medium px-3 py-1 rounded-full transition-all ${
      active
        ? 'text-slate-950 dark:text-white bg-black/10 dark:bg-white/10 font-semibold'
        : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10'
    }`;
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled
        ? 'bg-[#F5F5F7]/85 dark:bg-[#0B0F17]/90 backdrop-blur-md border-b border-black/5 dark:border-white/10 py-3 shadow-lg shadow-black/5 dark:shadow-black/40'
        : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">

        {/* Brand / Logo */}
        <Link to="/" className="flex items-center space-x-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-cyan via-brand-blue to-brand-cyan p-[2px] transition-transform group-hover:scale-105 shadow-md shadow-cyan-500/20">
            <img
              src="/avatar.webp"
              alt={personalInfo.name}
              className="w-full h-full rounded-[10px] object-cover object-top bg-white dark:bg-[#0B0F17]"
            />
          </div>
          <div>
            <span className="text-slate-900 dark:text-white font-bold text-base tracking-tight block group-hover:text-cyan-700 dark:group-hover:text-brand-cyan transition-colors">
              {personalInfo.name}
            </span>
            <span className="text-xs text-slate-600 dark:text-slate-400 block font-mono">
              Product Manager @ Tekion • Founder
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links (Apple Frosted Pill) */}
        <div className="hidden lg:flex items-center space-x-1 lg:space-x-2 bg-black/[0.04] dark:bg-white/5 border border-black/10 dark:border-white/10 px-4 py-1.5 rounded-full backdrop-blur-md shadow-sm">
          {DESKTOP_LINKS.map((link) => (
            <Link
              key={link.name}
              to={link.to}
              aria-current={isActive(pathname, link.match) ? 'page' : undefined}
              className={linkClass(link, false)}
            >
              {link.name}
            </Link>
          ))}
          <div
            ref={moreRef}
            className="relative"
            onMouseEnter={() => setMoreOpen(true)}
            onMouseLeave={() => setMoreOpen(false)}
          >
            <button
              type="button"
              onClick={() => setMoreOpen((open) => !open)}
              aria-haspopup="menu"
              aria-expanded={moreOpen}
              className={`text-xs lg:text-sm font-medium px-3 py-1 rounded-full transition-all inline-flex items-center gap-1 whitespace-nowrap ${
                isMoreActive || moreOpen
                  ? 'text-slate-950 dark:text-white bg-black/10 dark:bg-white/10 font-semibold'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10'
              }`}
            >
              <span>More</span>
              <svg
                className={`w-3.5 h-3.5 transition-transform duration-200 ${moreOpen ? 'rotate-180' : ''}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {moreOpen && (
              <div
                role="menu"
                className="absolute right-0 top-full pt-2.5 w-60 z-50"
              >
                <div className="rounded-2xl bg-[#F5F5F7]/95 dark:bg-[#0B0F17]/95 backdrop-blur-xl border border-black/10 dark:border-white/10 shadow-xl shadow-black/10 dark:shadow-black/50 p-1.5">
                  {MORE_LINKS.map((link) => {
                    const active = isActive(pathname, link.match);
                    return (
                      <Link
                        key={link.name}
                        to={link.to}
                        role="menuitem"
                        aria-current={active ? 'page' : undefined}
                        className={`block rounded-xl px-3 py-2 transition-colors ${
                          active
                            ? 'bg-black/10 dark:bg-white/10 text-slate-950 dark:text-white'
                            : 'text-slate-700 dark:text-slate-200 hover:bg-black/5 dark:hover:bg-white/10 hover:text-slate-950 dark:hover:text-white'
                        }`}
                      >
                        <span className="block text-sm font-semibold leading-tight">{link.name}</span>
                        <span className="block text-xs text-slate-500 dark:text-slate-400 mt-0.5">{link.desc}</span>
                      </Link>
                    );
                  })}
                  <div className="my-1.5 border-t border-black/10 dark:border-white/10" />
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => { setMoreOpen(false); onOpenResume(); }}
                    className="w-full text-left rounded-xl px-3 py-2 transition-colors hover:bg-black/5 dark:hover:bg-white/10 flex items-center justify-between gap-2"
                  >
                    <span>
                      <span className="block text-sm font-semibold text-cyan-700 dark:text-brand-cyan leading-tight">Resume</span>
                      <span className="block text-xs text-slate-500 dark:text-slate-400 mt-0.5">Quick view &amp; full resume</span>
                    </span>
                    <span className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-brand-cyan/20 border border-brand-cyan/40 text-cyan-800 dark:text-brand-cyan">PDF</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="hidden sm:flex items-center space-x-2 lg:space-x-3">
          {/* Theme Toggle (Apple Segmented Style) */}
          <button
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="p-2 rounded-xl border transition-all text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white border-black/10 dark:border-white/10 hover:border-black/20 dark:hover:border-white/20 bg-black/[0.03] dark:bg-white/5 backdrop-blur-md shadow-sm"
          >
            {theme === 'dark' ? (
              <svg className="w-4 h-4 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            ) : (
              <svg className="w-4 h-4 text-slate-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </button>

          <button
            onClick={onOpenContact}
            className="inline-flex items-center space-x-1.5 text-xs font-semibold px-4 py-2 rounded-xl bg-brand-cyan hover:bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-500/25 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
          >
            <span>Let's Talk</span>
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>

        {/* Mobile menu trigger */}
        <div className="lg:hidden flex items-center space-x-2">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-2 text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white rounded-lg"
          >
            {theme === 'dark' ? (
              <svg className="w-5 h-5 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            ) : (
              <svg className="w-5 h-5 text-slate-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="p-2 text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white rounded-lg"
          >
            {mobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#F5F5F7]/95 dark:bg-[#0B0F17]/95 border-b border-black/10 dark:border-white/10 px-4 pt-3 pb-6 space-y-3 backdrop-blur-xl transition-colors">
          {MOBILE_GROUPS.map((group) => (
            <div key={group.label} className="pt-1">
              <div className="text-[10px] font-mono uppercase tracking-widest text-slate-600 dark:text-slate-400 mb-1">{group.label}</div>
              {group.links.map((link) => (
                <Link key={link.name} to={link.to} className={linkClass(link, true)}>
                  {link.name}
                </Link>
              ))}
            </div>
          ))}
          <button
            onClick={() => { setMobileMenuOpen(false); onOpenResume(); }}
            className="block w-full text-left text-sm font-medium text-cyan-700 dark:text-brand-cyan py-2 border-b border-black/5 dark:border-white/5"
          >
            View Resume (PDF)
          </button>
          <div className="pt-2 flex items-center justify-between">
            <div className="flex space-x-3">
              <a href={personalInfo.links.github} target="_blank" rel="noreferrer" className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
              </a>
              <a href={personalInfo.links.linkedin} target="_blank" rel="noreferrer" className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
            </div>
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenContact(); }}
              className="text-xs font-semibold px-4 py-2 rounded-lg bg-brand-cyan text-slate-950"
            >
              Let's Talk
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
