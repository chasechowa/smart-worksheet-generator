import type { MCQuestion } from '../types';

export function isProse(q?: MCQuestion) {
  return q?.id?.toLowerCase() === 'q10' && (q.format === 'prose-summary' || q.options?.length === 6);
}

export function proseKey(value: unknown): string {
  const letters = String(value ?? '').toUpperCase().replace(/[\s,;/&]+/g, '');
  return /^[A-F]{3}$/.test(letters) && new Set(letters).size === 3
    ? [...letters].sort().join(', ') : '';
}

export function proseProblem(q: MCQuestion): string {
  const items = Array.isArray(q.options) ? q.options.map(x => String(x ?? '').trim().toLowerCase()) : [];
  if (typeof q.question !== 'string' || !q.question.trim() || !q.options?.every(x => typeof x === 'string') || items.length !== 6 || items.includes('') || new Set(items).size !== 6)
    return 'Prose Summary needs an introduction and six distinct statements.';
  return proseKey(q.answer) ? '' : 'Prose Summary needs three different answers A–F.';
}

// Keep the serialized question compatible with existing worksheets and answer maps.
export function prepareProse(raw: MCQuestion & {mainIdeas?: string[], trueMinorDetails?: string[], distortedClaim?: string, alternatives?: string[], introduction?: string, correctAnswers?: string[], distractorIdeas?: string[]}): MCQuestion {
  const {mainIdeas, trueMinorDetails, distortedClaim, alternatives: legacy, ...rest} = raw;
  const alternatives = Array.isArray(trueMinorDetails) && trueMinorDetails.length === 2 && typeof distortedClaim === 'string' && distortedClaim.trim()
    ? [...trueMinorDetails, distortedClaim] : legacy ?? raw.distractorIdeas;
  const q: MCQuestion = {...rest, question:raw.question || raw.introduction || 'Which three statements best summarize the passage?', id:'q10', format:'prose-summary', type:'Structure / Function / Synthesis',
    cognitiveLevel:'synthesis', scope:'whole-text', answer:proseKey(raw.answer || raw.correctAnswers)};
  if (Array.isArray(mainIdeas) && Array.isArray(alternatives) && mainIdeas.length === 3 && alternatives.length === 3) {
    const items = [...mainIdeas, ...alternatives].map((text,i) => ({text, major:i < 3}));
    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i+1));
      [items[i], items[j]] = [items[j], items[i]];
    }
    q.options = items.map(item => item.text);
    q.answer = items.map((item,i) => item.major ? 'ABCDEF'[i] : '').filter(Boolean).join(', ');
  }
  return q;
}
