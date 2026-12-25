import React, { useState, useEffect } from 'react';

// Hidden while the resume or contact overlay is open, so it never sits on top of
// the overlay's own buttons (it collided with "Full resume" on phones).
function isOverlayOpen() {
  return (
    document.documentElement.classList.contains('resume-open') ||
    document.body.style.overflow === 'hidden'
  );
}

export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  const [overlayOpen, setOverlayOpen] = useState(isOverlayOpen);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 900);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sync = () => setOverlayOpen(isOverlayOpen());
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    observer.observe(document.body, { attributes: true, attributeFilter: ['style'] });
    sync();
    return () => observer.disconnect();
  }, []);

  const scrollToTop = () => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (!visible || overlayOpen) return null;

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      title="Back to top"
      className="print:hidden fixed bottom-5 left-4 sm:left-6 z-40 w-10 h-10 rounded-full bg-white/90 dark:bg-[#0B0F17]/90 border border-brand-cyan/40 text-cyan-700 dark:text-brand-cyan shadow-xl shadow-black/10 dark:shadow-black/60 backdrop-blur-md flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 hover:border-cyan-400 transition-all transform hover:scale-105"
    >
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 15l7-7 7 7" />
      </svg>
    </button>
  );
}
