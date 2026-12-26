import React from 'react';

// Shared ambient background for inner pages: the same grid texture and soft colour glow as the homepage hero.
// Rendered once in App.jsx so every inner page gets an identical top treatment.
export default function PageAmbient() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[560px] overflow-hidden">
      <div className="absolute inset-0 hero-grid" />
      <div className="aurora-blob -top-32 -left-24 w-[34rem] h-[34rem] bg-brand-cyan/25" />
      <div className="aurora-blob top-10 right-0 w-[28rem] h-[28rem] bg-brand-blue/20" style={{ animationDelay: '-6s' }} />
    </div>
  );
}
