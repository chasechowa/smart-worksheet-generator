import type { Difficulty } from '../types';

export const readingDesign = {
  A1: { option:'2–5', prose:'5–8', example:'“Mia brings bread to Leo.” Ask who gets the bread. Use names from the story, not unrelated objects.' },
  A2: { option:'4–7', prose:'8–12', example:'“The bus was late. Kim missed class.” Ask why Kim missed class. Contrast the cause with another real event.' },
  B1: { option:'6–10', prose:'12–16', example:'If a town extends library hours after worker feedback, infer whose needs were overlooked. A plausible error reverses the sequence.' },
  B2: { option:'9–13', prose:'16–20', example:'If a town plans a trial after complaints, infer what concern motivated it. A later improvement alone cannot prove an earlier motive. “May help” does not mean “will solve”.' },
  C1: { option:'12–17', prose:'19–24', example:'A reviewer praises a finding but questions the sample. Distinguish caution about generalization from rejection of the result. Separate reported voices from the author.' },
};

export function evidenceStem(level: Difficulty, id: string) {
  const claim = level === 'B2' && id === 'q7' ? 6 : level === 'C1' && id === 'q5' ? 4 : 0;
  return claim ? 'Which quotation from the passage best supports the answer to Question ' + claim + '?' : '';
}

export const flexibleSlot = { A1:9, A2:7, B1:8, B2:9, C1:8 } as const;

const vocabularyTest = {
  A1:'a familiar concrete word made clear by an action or picture-like description',
  A2:'an everyday word whose meaning depends on a nearby event or contrast',
  B1:'a phrase or secondary sense that needs a contextual clue',
  B2:'a non-obvious academic or domain-specific sense distinguishable by a precise contextual clue',
  C1:'a nuanced technical, figurative or disciplinary use whose interpretation depends on the argument',
};

export function flexiblePrompt(level: Difficulty) {
  const basic = level==='A1' || level==='A2';
  return '- Q'+flexibleSlot[level]+' Choose ONE item. Default: Literal Comprehension, cognitiveLevel: retrieval, single-paragraph. '+
    (basic ? 'Ask for an unused explicit action or detail.' :
      'Paraphrase an unused explicit relationship, experimental condition, observation or result. Preserve its scope.')+
    ' Use Vocabulary in Context, cognitiveLevel: '+(basic?'retrieval':'inference')+
    ' only for '+vocabularyTest[level]+'. '+
    (basic ? 'Use alternatives of the same word class.' :
      'Prefer two real senses of one word when useful, never require polysemy. Avoid trivial synonyms.')+
    ' Substitute each option in context. If two fit (e.g. inviting and appealing for attractive), or no worthwhile target exists, use the factual item. Never omit this slot.';
}

const targets = {
  A1: ['topic','person','place','action','object','event','description','time','word'],
  A2: ['topic','actor','fact','sequence','cause','result','word','detail','simple implication'],
  B1: ['main point','context','process','detail','example','purpose','linked clues','word','function'],
  B2: ['message','background','early constraint','cross-section link','decision or result','local inference','proof of Q6','author stance','word'],
  C1: ['thesis','synthesis','tension','local inference','proof of Q4','implication','rhetoric','word','interaction'],
};

// Both parallel batches derive the same source zones without a planning request.
export function sourceParts(article: string) {
  let parts = article.trim().split(/\n\s*\n/).filter(Boolean);
  if (parts.length < 3) parts = article.trim().split(/\n+/).filter(Boolean);
  if (parts.length < 3) {
    // Some PDF imports flatten numbered paragraphs into one line.
    const numbered = article.trim().split(/\s+(?=\d{1,2} [A-Z])/);
    const first = /^1 /.test(numbered[0]) ? 0 : 1;
    const body = numbered.slice(first);
    if (body.length >= 3 && body.every((p,i)=>p.startsWith((i+1)+' '))) parts = numbered;
  }
  if (parts.length < 3) parts = article.trim().split(/(?<=[.!?])\s+/);
  return parts;
}

export function readingPlan(article: string, level: Difficulty, start: number, end: number) {
  const parts = sourceParts(article);
  const text = parts.map((p,i) => `[S${i+1}] ${p.trim()}`).join('\n');
  const sources = parts.flatMap((p,i) => p.trim().split(/\s+/).length >= 8 && (!p.trim().endsWith('?') || /[.!]/.test(p)) ? [i+1] : []);
  const pool = sources.length > 1 ? sources : parts.map((_,i) => i+1);
  const at = (fraction:number) => 'S' + pool[Math.round(fraction * (pool.length - 1))];
  const slots = ['whole text', at(0), at(.2), at(.36), at(.5), at(.63), at(.76), at(.88), at(1)];
  if (level === 'B2') {
    slots[3] = at(.33) + ' + ' + at(.66);
    slots[5] = slots[6] = at(.82);
    slots[8] = at(1);
    slots[7] = 'author framing across the text';
  }
  if (level === 'C1') slots[4] = slots[3];
  const focus = slots.map((source,i) => `Q${i+1} → ${source}`).slice(start-1, end).join(', ');
  const reserved = slots.map((zone,i)=> i+1 < start || i+1 > end ? 'Q'+(i+1)+' '+zone : '').filter(Boolean).join(', ');
  // Both requests see the same short sentence cues, including the other batch's
  // reserved material. Use distinct sentences even when zones coincide.
  const sentences = parts.map(p=>p.replace(/^\d+\s+/,'').split(/(?<=[.!?])\s+/)
    .filter(t=>t.trim() && !t.endsWith('?')));
  const claimed = new Set<string>();
  const cues = slots.map((zone,i)=>{
    const role = targets[level][i];
    if (role==='word') return 'Q'+(i+1)+' unused fact or contextual meaning';
    if (evidenceStem(level,'q'+(i+1)) || !zone.startsWith('S') || zone.includes('+'))
      return 'Q'+(i+1)+' '+role;
    const choices = sentences[Number(zone.slice(1))-1];
    const signal = role==='local inference' ? /\b(because|since|therefore|as a result|without|believe|view|suggests?|implies|despite)\b/i
      : role==='early constraint' ? /\b(but|yet|however|lack|cost|expensive|challenge|problem|need)\b/i
      : role==='decision or result' ? /\b(decided|chose|increase|increased|decline|result|led to|refused|turned down)\b/i
      : undefined;
    const sentence = (signal && choices.find(t=>!claimed.has(t) && signal.test(t)))
      || choices.find(t=>!claimed.has(t) && t.split(/\s+/).length>=6)
      || choices.find(t=>!claimed.has(t));
    if (!sentence) return 'Q'+(i+1)+' '+role;
    claimed.add(sentence);
    return 'Q'+(i+1)+' '+role+': '+sentence.split(/\s+/).slice(0,13).join(' ');
  });
  return {text, focus, reserved, cues:cues.join(' | ')};
}

// Split only after the complete sentence has been written. Preserve intact
// expressions and leave invalid or repeated targets visible for local top-up.
export function extractGaps(text: string, article: string) {
  const source = article.toLowerCase().replace(/\s+/g,' ');
  const plain = text.replace(/\[\[|\]\]/g,'').toLowerCase().replace(/\s+/g,' ');
  const blanks: string[] = [];
  const paragraph = text.replace(/\[\[([^\[\]]+)\]\]/g, (_, raw:string, offset:number) => {
    const answer = raw.trim().replace(/\s+/g,' ');
    const right = text.slice(offset + raw.length + 4);
    if ((/[A-Z][a-z]+$/.test(answer) && /^ [A-Z]/.test(right)) ||
        /^(is|was|are|were|in|on|at|from|to|of|by|with) (a|an|the) /i.test(answer)) return answer;
    if (!answer || blanks.length >= 5) return answer;
    const escaped = answer.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
    const pattern = new RegExp('(?<![a-z])' + escaped + '(?![a-z])','g');
    if (!source.match(pattern) || plain.match(pattern)?.length !== 1) return answer;
    blanks.push(answer);
    return '[BLANK]';
  });
  // Correct only an unambiguous article mismatch; spelling alone cannot
  // determine pronunciation for words such as "university" or "hour".
  let i = 0;
  const corrected = paragraph.replace(/\b(a|an)\s+\[BLANK\]|\[BLANK\]/gi, (match, articleWord) => {
    const answer = blanks[i++] || '';
    if (!articleWord || !/^a[b-df-hj-np-tv-z][a-z]+/.test(answer)) return match;
    return articleWord === 'a' ? 'an [BLANK]' : articleWord === 'A' ? 'An [BLANK]' : match;
  });
  return {paragraph:corrected, blanks};
}
