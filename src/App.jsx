import React, { useState, useEffect, useCallback, Suspense, lazy } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import PageAmbient from './components/PageAmbient';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

import { SiteContext } from './context/SiteContext';
import ScrollToTop from './components/ScrollToTop';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import ContactModal from './components/ContactModal';
const ProfileChat = lazy(() => import('./components/ProfileChat'));
import ResumeModal from './components/ResumeModal';
import ProjectRedirect from './components/ProjectRedirect';
import { COMMERCIAL_VENTURES, OPEN_SOURCE_TOOLS } from './data/portfolioData';

import Home from './pages/Home';
const About = lazy(() => import('./pages/About'));
const Experience = lazy(() => import('./pages/Experience'));
const StartupPage = lazy(() => import('./pages/StartupPage'));
const StartupsPage = lazy(() => import('./pages/StartupsPage'));
const VenturesPage = lazy(() => import('./pages/VenturesPage'));
const OpenSourcePage = lazy(() => import('./pages/OpenSourcePage'));
const HackathonsPage = lazy(() => import('./pages/HackathonsPage'));
const CaseStudiesPage = lazy(() => import('./pages/CaseStudiesPage'));
const NotFound = lazy(() => import('./pages/NotFound'));

export default function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [walkthroughSubject, setWalkthroughSubject] = useState('');
  const [resumeTab, setResumeTab] = useState('quick');
  const { pathname } = useLocation();
  // Home, Trippy and FixIT have their own hero treatment, so the shared background is for the other pages.
  const showAmbient = !['/', '/startups/trippy', '/startups/fixit', '/trippy', '/fixit'].includes(pathname);

  // Initialize Lenis inertial smooth scroll
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
      infinite: false,
    });

    window.__lenis = lenis;

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      delete window.__lenis;
    };
  }, []);

  // Pause Lenis when modal is open to avoid background scroll
  useEffect(() => {
    if (window.__lenis) {
      if (isContactOpen || isResumeOpen) {
        window.__lenis.stop();
      } else {
        window.__lenis.start();
      }
    }
  }, [isContactOpen, isResumeOpen]);

  // Shareable deep links: /#resume and /#resume-full
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash;
      if (hash === '#resume' || hash === '#resume-full') {
        setResumeTab(hash === '#resume-full' ? 'full' : 'quick');
        setIsResumeOpen(true);
      }
    };

    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const openContact = useCallback((subject = '') => {
    setWalkthroughSubject(subject);
    setIsContactOpen(true);
  }, []);

  const openResume = useCallback((tab = 'quick') => {
    setResumeTab(tab);
    setIsResumeOpen(true);
    window.history.replaceState(null, '', tab === 'full' ? '#resume-full' : '#resume');
  }, []);

  const handleCloseResume = () => {
    setIsResumeOpen(false);
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
  };

  return (
    <SiteContext.Provider value={{ openContact, openResume }}>
      <div className="min-h-screen bg-surface-dark text-slate-900 dark:text-slate-100 flex flex-col selection:bg-brand-cyan selection:text-slate-950 relative overflow-x-clip transition-colors duration-300">
        <ScrollToTop />
        <ScrollProgress />

        <Navbar
          onOpenContact={() => openContact()}
          onOpenResume={() => openResume('quick')}
        />

        <main className="flex-grow relative z-10">
          {showAmbient && <PageAmbient />}
          <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/work-experience" element={<Experience />} />
            <Route path="/experience" element={<Navigate to="/work-experience" replace />} />
            <Route path="/startups" element={<StartupsPage />} />
            <Route path="/startups/trippy" element={<StartupPage active="trippy" />} />
            <Route path="/startups/fixit" element={<StartupPage active="fixit" />} />
            <Route path="/startups/usefolio" element={<StartupPage active="usefolio" />} />
            <Route path="/trippy" element={<Navigate to="/startups/trippy" replace />} />
            <Route path="/fixit" element={<Navigate to="/startups/fixit" replace />} />
            <Route path="/usefolio" element={<Navigate to="/startups/usefolio" replace />} />
            <Route path="/product-builds" element={<VenturesPage />} />
            <Route path="/product-builds/:projectId" element={<ProjectRedirect base="/product-builds" items={COMMERCIAL_VENTURES} />} />
            <Route path="/ventures" element={<Navigate to="/product-builds" replace />} />
            <Route path="/ventures/:projectId" element={<ProjectRedirect base="/product-builds" items={COMMERCIAL_VENTURES} />} />
            <Route path="/open-source" element={<OpenSourcePage />} />
            <Route path="/open-source/:projectId" element={<ProjectRedirect base="/open-source" items={OPEN_SOURCE_TOOLS} />} />
            <Route path="/hackathons" element={<HackathonsPage />} />
            <Route path="/case-studies" element={<CaseStudiesPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          </Suspense>
        </main>

        <Footer onOpenContact={() => openContact()} />

        <BackToTop />

        {!isContactOpen && !isResumeOpen && (
          <Suspense fallback={null}>
            <ProfileChat />
          </Suspense>
        )}

        <ContactModal
          isOpen={isContactOpen}
          onClose={() => setIsContactOpen(false)}
          defaultSubject={walkthroughSubject}
        />

        <ResumeModal
          isOpen={isResumeOpen}
          onClose={handleCloseResume}
          initialTab={resumeTab}
        />
      </div>
    </SiteContext.Provider>
  );
}
