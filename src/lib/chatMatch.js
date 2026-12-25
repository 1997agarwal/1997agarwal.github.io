// Tiny keyword matcher for the profile assistant. Pure JS, no network calls.
import { KNOWLEDGE, FALLBACK, DECLINE } from '../data/chatKnowledge.js';

const STOP = new Set([
  'a', 'an', 'the', 'is', 'are', 'was', 'were', 'be', 'do', 'does', 'did', 'you', 'your', 'yours', 'i', 'me', 'my',
  'we', 'our', 'it', 'its', 'of', 'to', 'in', 'on', 'at', 'for', 'and', 'or', 'with', 'what', 'who', 'how', 'where',
  'when', 'why', 'which', 'about', 'tell', 'can', 'could', 'would', 'should', 'please', 'have', 'has', 'had', 'any',
  'that', 'this', 'there', 'so', 'if', 'as', 'by', 'from', 'up', 'out', 'just', 'some', 'more', 'harshit', 'agarwal',
]);

export function tokenize(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9.+\-\s]/g, ' ')
    .split(/\s+/)
    .map((t) => t.replace(/^[.\-+]+|[.\-+]+$/g, ''))
    .filter((t) => t.length > 1 && !STOP.has(t));
}

// Normalises a question for exact matching against the suggested chip labels.
export function answerFor(query) {
  const q = String(query || '').trim();
  if (!q) return { text: FALLBACK, id: null };

  const lower = q.toLowerCase();
  const declined = DECLINE.find((d) => d.match.some((w) => new RegExp(`\\b${w}\\b`).test(lower)));
  if (declined) return { text: declined.answer, id: 'declined' };

  // Exact match on the full question first (before stop-words are removed, so "Who are you?" works).
  const plain = (x) => x.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
  const exactItem = KNOWLEDGE.find((item) => item.questions.some((x) => plain(x) === plain(q)));
  if (exactItem) return { text: exactItem.answer, id: exactItem.id };

  const qTokens = new Set(tokenize(q));
  if (qTokens.size === 0) return { text: FALLBACK, id: null };

  let best = null;
  let bestScore = 0;
  for (const item of KNOWLEDGE) {

    const terms = new Set([
      ...item.keywords.map((k) => k.toLowerCase()),
      ...item.questions.flatMap((x) => tokenize(x)),
    ]);
    let score = 0;
    for (const t of qTokens) {
      if (terms.has(t)) score += 1;
      else if ([...terms].some((term) => term.length > 3 && (t.startsWith(term) || term.startsWith(t) && t.length > 3))) score += 0.5;
    }
    if (score > bestScore) {
      bestScore = score;
      best = item;
    }
  }

  if (best && bestScore >= 1) return { text: best.answer, id: best.id };
  return { text: FALLBACK, id: null };
}

export function suggestedQuestions() {
  return KNOWLEDGE.filter((k) => k.suggested).map((k) => k.questions[0]);
}
