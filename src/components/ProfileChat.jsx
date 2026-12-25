import React, { useEffect, useRef, useState } from 'react';
import { answerFor, suggestedQuestions } from '../lib/chatMatch';

const GREETING =
  'Hi, I am a quick guide to Harshit’s portfolio. Ask about experience, projects, awards or how to get in touch. Answers come only from this site.';

// Floating Q&A assistant. Answers are matched locally from chatKnowledge.js, so nothing leaves the browser.
export default function ProfileChat() {
  const [open, setOpen] = useState(false);
  const [teaser, setTeaser] = useState(false);

  // One-time teaser after a short delay. Dismissal lasts for this browser tab session, so the teaser returns on the next visit.
  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem('profile-chat-teaser-seen') === '1';
    } catch {
      seen = false;
    }
    if (seen) return undefined;
    const id = setTimeout(() => setTeaser(true), 4000);
    return () => clearTimeout(id);
  }, []);

  const dismissTeaser = () => {
    setTeaser(false);
    try {
      sessionStorage.setItem('profile-chat-teaser-seen', '1');
    } catch {
      /* storage unavailable: the teaser simply shows again next visit */
    }
  };

  const toggle = () => {
    dismissTeaser();
    setOpen((v) => !v);
  };
  const [messages, setMessages] = useState([{ role: 'bot', text: GREETING }]);
  const [input, setInput] = useState('');
  const inputRef = useRef(null);
  const logRef = useRef(null);
  const chips = suggestedQuestions();

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [messages]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const ask = (question) => {
    const text = question.trim();
    if (!text) return;
    const { text: answer } = answerFor(text);
    setMessages((m) => [...m, { role: 'user', text }, { role: 'bot', text: answer }]);
    setInput('');
  };

  const onSubmit = (e) => {
    e.preventDefault();
    ask(input);
  };

  return (
    <div className="print:hidden fixed bottom-5 right-4 sm:right-6 z-40 flex flex-col items-end gap-3">
      {teaser && !open && (
        <div className="max-w-[260px] glass rounded-2xl rounded-br-sm px-4 py-3 shadow-xl text-sm text-slate-800 dark:text-slate-200 flex items-start gap-3">
          <span>Hi, I am a quick guide to Harshit’s work. Ask about experience, projects or awards.</span>
          <button type="button" onClick={dismissTeaser} aria-label="Dismiss" className="text-slate-500 hover:text-slate-900 dark:hover:text-white leading-none">
            ×
          </button>
        </div>
      )}

      {open && (
        <div
          id="profile-chat"
          role="dialog"
          aria-label="Ask about Harshit"
          className="glass w-[min(360px,calc(100vw-2rem))] h-[min(480px,70vh)] rounded-2xl shadow-2xl flex flex-col overflow-hidden bg-white/95 dark:bg-[#0B0F17]/95"
        >
          <div className="flex items-center justify-between px-4 py-3 border-b border-surface-border">
            <div>
              <div className="text-sm font-bold text-slate-900 dark:text-white">Ask about Harshit</div>
              <div className="text-[11px] font-mono text-slate-600 dark:text-slate-400">Answers come from this site only</div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-black/5 dark:hover:bg-white/10"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div ref={logRef} aria-live="polite" className="flex-grow overflow-y-auto px-4 py-3 space-y-3">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-sm leading-relaxed ${
                    m.role === 'user'
                      ? 'bg-brand-cyan text-slate-950'
                      : 'bg-black/[0.04] dark:bg-white/[0.06] text-slate-800 dark:text-slate-200'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          <div className="px-4 pb-2 flex flex-wrap gap-2">
            {chips.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => ask(c)}
                className="text-[11px] px-2.5 py-1 rounded-full border border-surface-border text-slate-700 dark:text-slate-300 hover:border-cyan-600 dark:hover:border-brand-cyan"
              >
                {c}
              </button>
            ))}
          </div>

          <form onSubmit={onSubmit} className="flex items-center gap-2 px-3 py-3 border-t border-surface-border">
            <label htmlFor="profile-chat-input" className="sr-only">Ask a question</label>
            <input
              id="profile-chat-input"
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about experience, projects…"
              maxLength={200}
              className="flex-grow px-3 py-2 rounded-lg bg-surface-dark border border-surface-border text-sm text-slate-900 dark:text-slate-200 focus:outline-none focus:border-brand-cyan"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              className="px-3 py-2 rounded-lg bg-brand-cyan disabled:opacity-50 text-slate-950 text-sm font-bold"
            >
              Ask
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-controls="profile-chat"
        className="group flex items-center gap-2.5 pl-3.5 pr-4 py-3 rounded-full bg-brand-cyan hover:bg-cyan-400 text-slate-950 text-sm font-bold shadow-xl shadow-cyan-500/30 hover:-translate-y-0.5 transition-all"
      >
        {open ? (
          'Close'
        ) : (
          <>
            <span className="relative flex w-2.5 h-2.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
              <span className="relative inline-flex rounded-full w-2.5 h-2.5 bg-emerald-500" />
            </span>
            Ask me anything
          </>
        )}
      </button>
    </div>
  );
}
