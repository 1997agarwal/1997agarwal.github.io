import React, { Suspense, lazy } from 'react';
import Hero from '../components/Hero';
import Marquee from '../components/Marquee';
import Lanes from '../components/Lanes';
const ChartsSection = lazy(() => import('../components/ChartsSection'));
import GoDeeper from '../components/GoDeeper';
import ClosingCTA from '../components/ClosingCTA';
import NumbersBand from '../components/NumbersBand';
import FAQ from '../components/FAQ';
import Testimonials from '../components/Testimonials';
import { TESTIMONIALS } from '../data/portfolioData';
import { usePageMeta } from '../components/PageMeta';

// Every block gets the same top spacing, so the gap between any two blocks is identical.
function Block({ children }) {
  return <div className="pt-16 md:pt-20">{children}</div>;
}

// Landing page, top to bottom: who I am, what I've built, the numbers, then credentials.
export default function Home() {
  usePageMeta({});
  return (
    <>
      <Hero />
      <div className="pt-10 md:pt-12 pb-10"><NumbersBand /></div>
      <Marquee />
      <Block><Lanes /></Block>
      <Block><Suspense fallback={<div className="min-h-[420px]" aria-hidden="true" />}><ChartsSection /></Suspense></Block>
      <Block><GoDeeper /></Block>
      {TESTIMONIALS.length > 0 && <Block><Testimonials /></Block>}
      <Block><FAQ /></Block>
      <Block><ClosingCTA /></Block>
      <div className="pb-24 md:pb-28" />
    </>
  );
}
