import { extractGaps, readingDesign, readingPlan } from '../readingDesign';
import { afterEach, expect, it, vi } from 'vitest';
import { validateMC } from '../../validators/mcValidator';
import { validateKeys } from '../../validators/keysValidator';
import { proseKey } from '../proseSummary';
import { selectShortGaps, generateSectionedWorksheet, ensureFiveBlanks, repairSummary, regenerateMCQuestion } from '../aiService';
import type { AIConfig, Difficulty } from '../../types';

const config: AIConfig = { provider: 'deepseek', apiKey: 'mock', enabled: true, model: 'deepseek-v4-flash' };
const article = 'Foxes hunt at night. Birds eat fruit. Trees provide shelter and food.';
it('preserves the completed paragraph while reducing split phrases',()=>{
  const blanks=['hire professional','influencers edit','high purchase','indicate threatening','make human'];
  const paragraph='They [BLANK] photographers. Many [BLANK] photos. A [BLANK] cost. They [BLANK] behavior. We [BLANK] connections.';
  let i=0;
  const source=paragraph.replace(/\[BLANK\]/g,()=>blanks[i++]);
  const result=selectShortGaps(paragraph,blanks,source,2);
  expect(result.blanks).toEqual(['hire','edit','purchase','indicate','make']);
  expect(result.paragraph.replace(/\[BLANK\]/g,()=>result.blanks.shift()!)).toBe(source);
});

it('uses a new concept instead of the plural form of an existing answer',()=>{
  const source='An interactive experience. More interactive experiences. A dramatic impact. New maps. Better apps. Simple plans.';
  const result=selectShortGaps('An [BLANK]. More [BLANK]. A dramatic impact. New [BLANK]. Better [BLANK]. Simple [BLANK].',
    ['interactive experience','interactive experiences','maps','apps','plans'],source,2);
  expect(result.blanks).toHaveLength(5);
  expect(result.blanks).not.toContain('interactive experiences');
});

it.each<Difficulty>(['A1','A2','B1','B2','C1'])('%s reserves the same secondary details across batches',level=>{
  const body=Array.from({length:8},(_,i)=>'People use pictures to tell a story in city '+i+'. For example, Sam photographed '+(i+2)+' birds by a lake.').join('\n\n');
  const early=readingPlan(body,level,1,5),late=readingPlan(body,level,6,10);
  expect(early.details).toEqual(late.details);
  expect(late.details.length).toBeGreaterThan(0);
  for(const detail of late.details) expect(late.bank).not.toContain(detail);
});
it('prioritizes measured findings over general claims for the linked pair', () => {
  const parts=Array.from({length:6},(_,i)=>'A separate introductory statement with enough words for section '+i+'.');
  const result='A recent study found that pictures improved recall after one hour.';
  parts[4]='This effect has wide implications. Several groups use these materials. '+result;
  const plan=readingPlan(parts.join('\n\n'),'B2',6,10);
  expect(plan.bank[0]).toBe(result);
  expect(plan.cues).toContain('Q6 local inference: '+result);
  const long='Because the records were missing, the bank could not verify the income of the applicants and they could not qualify for a loan or insurance.';
  parts[4]=long+' A fee was charged for each transfer.';
  expect(readingPlan(parts.join('\n\n'),'B2',6,10).bank[0]).toBe(long);
});
afterEach(() => vi.unstubAllGlobals());

function simulate(missingBatch = false, mode = 'inline') {
  const requests: string[] = [];
  vi.stubGlobal('fetch', async (_url: string, init: RequestInit) => {
    const body = JSON.parse(String(init.body));
    const prompt = body.messages[1].content;
    requests.push(prompt);
    expect(body.model).toBe(config.model);
    expect(body.thinking.type).toBe('disabled');
    const start = prompt.includes('q1-q5') ? 1 : 6;
    if (missingBatch && start === 6 && prompt.includes('Multiple choice'))
      return new Response('unauthorized', { status: 401 });
    const result = prompt.includes('Multiple choice') ? {
      multipleChoice: Array.from({length: 5}, (_, i) => start+i === 10 ? {
        id:'q10', question:'Animals use resources.', mainIdeas:['Foxes hunt','Birds eat','Trees provide food'],
        alternatives:['At night','Fruit','Insects'], explanation:'Main ideas',
      } : ({
        id: 'q' + (start+i), question: 'Who hunts?', answer: 'A',
        options: ['Foxes', 'Birds', 'Trees', 'A deliberately much longer alternative here'],
      })),
    } : { summary: { paragraph: article.replace('Foxes', '[BLANK]'), blanks: ['Foxes'] } };
    if (mode === 'marked') {
      if (result.summary) result.summary.paragraph = '[[Foxes]] hunt at [[night]]. [[Birds]] eat [[fruit]]. Trees provide [[shelter]] and food.';
      if (start === 6 && result.multipleChoice) {
        result.multipleChoice.pop();
        Object.assign(result, {proseSummary:{question:'Animals use resources.', mainIdeas:['Foxes hunt','Birds eat','Trees provide food'], trueMinorDetails:['At night','Fruit'], distortedClaim:'Insects'}});
      }
    }
    if (mode !== 'marked' && mode !== 'inline' && 'multipleChoice' in result && start === 6) {
      const prose = result.multipleChoice!.pop();
      if (mode === 'separate') Object.assign(result, { proseSummary: prose });
    }
    if (prompt.includes('Section: Prose Summary') && mode === 'missing')
      Object.assign(result, {q10:{introduction:'Animal life',mainIdeas:['a','b','c'],alternatives:['d','e','f']}});
    return Response.json({ choices: [{ message: { content: JSON.stringify(result) } }] });
  });
  return requests;
}

const options = {summary: true, mc: true, syntaxDeconstruction: false, sentenceInsertion: false,
  writing_expansion: false, writing_keywords: false, writing_qa: false, writing_critical: false};

it.each<Difficulty>(['A1','A2','B1','B2','C1'])('%s issues only three parallel requests despite quality warnings', async level => {
  const calls = simulate();
  const pending = generateSectionedWorksheet(article, level, config, undefined, options);
  expect(calls).toHaveLength(3);
  const data = await pending;
  expect(calls).toHaveLength(3);
  expect(data.multipleChoice).toHaveLength(10);
  const checked = validateMC(data,level,{randomizeAnswerDistribution:true}).fixedData;
  const q = checked.multipleChoice[9];
  const key = checked.keys.mc.q10;
  expect(key.split(', ').map(letter => q.options['ABCDEF'.indexOf(letter)]).sort()).toEqual(['Birds eat','Foxes hunt','Trees provide food']);
  expect(validateKeys(checked).filter(i=>i.message.includes('q10'))).toEqual([]);
  expect(data.keys.summary).toHaveLength(5);
  expect(calls.every(p => p.includes('Level: ' + level))).toBe(true);
});

it('keeps the other half and summary on batch failure', async () => {
  simulate(true);
  const data = await generateSectionedWorksheet(article, 'B2', config, undefined, options);
  expect(data.multipleChoice).toHaveLength(5);
  expect(data.summary.blanks).toHaveLength(5);
});

it('restores excess answers without losing words', () => {
  const result = ensureFiveBlanks('[BLANK] '.repeat(6), ['a','b','c','d','e','last word'], '', 3);
  expect(result.blanks).toHaveLength(5);
  expect(result.paragraph).toContain('last word');
});

it('repairs repeated objects and preserves adjacent words', () => {
  const summary = repairSummary({paragraph:'He [BLANK] the offer, then [BLANK] the city.', blanks:['turned the offer down','left']});
  expect(summary.paragraph).toBe('He [BLANK], then [BLANK] the city.');
});

it('checks three distinct A–F keys and regenerates Q10', async () => {
  expect(proseKey('A,A,F')).toBe('');
  expect(proseKey('GBC')).toBe('');
  simulate();
  const data = await generateSectionedWorksheet(article,'B2',config,undefined,options);
  const q = await regenerateMCQuestion(article,'B2','q10',data.multipleChoice,undefined,
    async () => ({multipleChoice:[{...data.multipleChoice[9],answer:'f d a'}]}));
  expect(q.answer).toBe('A, D, F');
});

it.each(['separate','missing','unusable'])('handles Q10 %s without discarding Q1–9', async mode => {
  const requests = simulate(false,mode);
  const data = await generateSectionedWorksheet(article,'B2',config,undefined,options);
  expect(requests).toHaveLength(mode === 'separate' ? 3 : 4);
  expect(data.multipleChoice).toHaveLength(mode === 'unusable' ? 9 : 10);
  const errors = validateMC(data,'B2').issues.filter(i => i.severity === 'error');
  expect(errors.map(i=>i.message)).toEqual(mode === 'unusable' ? ['Expected 10 MC questions, got 9'] : []);
});

it.each<Difficulty>(['A1','A2','B1','B2','C1'])('%s uses marked text and distinct prose roles in three calls', async level => {
  const calls = simulate(false,'marked');
  const data = await generateSectionedWorksheet(article,level,config,undefined,options);
  expect(calls).toHaveLength(3);
  const summaryPrompt = calls.find(p=>p.includes('Section: Title'))!;
  expect(summaryPrompt).toContain('even if adjacent');
  expect(summaryPrompt).toContain('Never add your own critique');
  expect(summaryPrompt).toContain(['A1','A2'].includes(level) ? 'single familiar content word' : 'ONE or TWO');
  if (level==='B2'||level==='C1') expect(calls.join(' ')).toContain('ONE narrow inference');
  expect(summaryPrompt).not.toContain('covering the whole article');
  if (level === 'B2') expect(summaryPrompt).toContain('90–120 words');
  const evidenceId = level==='C1' ? 5 : level==='B2' ? 7 : 0;
  if (evidenceId) expect(data.multipleChoice[evidenceId-1].question).toBe(
    'Which quotation from the passage best supports the answer to Question '+(evidenceId-1)+'?');
  else expect(data.multipleChoice[6].question).toBe('Who hunts?');
  const anchors = calls.filter(p=>p.includes('Multiple choice')).map(p=>p.split('Private anchors: ')[1].split('\n')[0]);
  expect(anchors[0]).toBe(anchors[1]);
  const slot = {A1:9,A2:7,B1:8,B2:9,C1:8}[level];
  expect(calls.join(' ')).toContain('Q'+slot+' Choose ONE item. Default: Literal Comprehension');
  expect(calls.join(' ')).toContain(['A1','A2'].includes(level) ? 'same word class' : 'two real senses');
  const factual = data.multipleChoice[slot-1];
  factual.type='Literal Comprehension';
  factual.cognitiveLevel='retrieval';
  factual.scope='single-paragraph';
  const checked = validateMC(data,level);
  expect(checked.fixedData.multipleChoice[slot-1].type).toBe('Literal Comprehension');
  expect(checked.issues.filter(i=>i.message.includes('Expected exactly') && i.message.includes('Vocabulary in Context'))).toEqual([]);
  expect(calls.filter(p=>p.includes('strongest rival'))).toHaveLength(2);
  if (level === 'B2' || level === 'C1') expect(calls.join(' ')).toContain('Never split decisive evidence');
  expect(calls.join(' ')).toContain(readingDesign[level].option);
  expect(calls.join(' ')).toContain(readingDesign[level].prose);
  expect(data.keys.summary).toEqual(['Foxes','night','Birds','fruit','shelter']);
  const q = data.multipleChoice[9];
  expect(q.answer.split(', ').map(k => q.options['ABCDEF'.indexOf(k)]).sort()).toEqual(['Birds eat','Foxes hunt','Trees provide food']);
});

it('restores complete objects, articles and gap order', () => {
  const text = 'He [[turned the offer down]] and began an [[ambitious]] project.';
  const plain = 'He turned the offer down and began an ambitious project.';
  const result = extractGaps(text,plain);
  expect(result.blanks).toEqual(['turned the offer down','ambitious']);
  expect(extractGaps('a [[ambitious]] plan',plain).paragraph).toBe('an [BLANK] plan');
  expect(result.paragraph.replace(/\[BLANK\]/g,()=>result.blanks.shift()!)).toBe(plain);
  expect(extractGaps('An ambitious and [[ambitious]] plan.',plain).blanks).toEqual([]);
});

it('assigns different material to the B2 inference and evidence pair', () => {
  const body = Array.from({length:7},(_,i)=> (i+1)+' This is a paragraph with eight or more words.').join('\n\n');
  expect(readingPlan(body,'B2',1,5).focus).toContain('Q3 → S2');
  expect(readingPlan(body,'B2',6,10).focus).toContain('Q6 → S6, Q7 → S6');
});

it('keeps country names intact and selects content across the summary', () => {
  const marked = 'He [[is a Colombian]] entrepreneur working [[in the United]] States. He saw firms [[disrupt markets]]. Drivers lacked bank accounts. He [[turned the offer down]]. A mobile wallet followed. He set [[ambitious goals]].';
  const article = marked.replace(/\[\[|\]\]/g,'');
  const gaps = extractGaps(marked,article);
  expect(gaps.blanks).toHaveLength(3);
  const result = ensureFiveBlanks(gaps.paragraph,gaps.blanks,article,4);
  expect(result.blanks).toHaveLength(5);
  expect(result.paragraph).toContain('is a Colombian');
  expect(result.paragraph).toContain('in the United States');
  expect(result.paragraph.replace(/\[BLANK\]/g,()=>result.blanks.shift()!)).toBe(article);
});

it('recovers numbered paragraphs after PDF line breaks disappear', () => {
  const body = 'Introduction. 1 One point. More details. 2 Another point. More details. 3 Last point.';
  expect(readingPlan(body,'B2',6,10).text).toContain('[S4] 3 Last point.');
});

it('keeps five targets from the central paragraph without forcing background coverage', () => {
  const source = 'Early history.\n\nMarket changes.\n\nCash payments left drivers without income records, blocking loans and insurance.\n\nLater advice.';
  const marked = 'Market changes mattered. [[Cash payments]] left [[drivers]] without [[income records]], blocking [[loans]] and [[insurance]].';
  const gaps = extractGaps(marked,source);
  const result = ensureFiveBlanks(gaps.paragraph,gaps.blanks,source,3);
  expect(result.blanks).toEqual(['Cash payments','drivers','income records','loans','insurance']);
});

it('keeps interview answers followed by the next question in the source pool', () => {
  const body = Array.from({length:7},(_,i)=> (i+1)+' This is a paragraph with a full factual answer.'+(i<5?' What next?':'')).join(' ');
  expect(readingPlan(body,'B2',6,10).focus).toContain('Q6 → S6, Q7 → S6');
  expect(readingPlan(body,'B2',6,10).reserved).toContain('Q3 S2');
});

it.each([1,2])('repairs an already full set of five long targets at limit %i', limit => {
  const answers = ['Tourism brings','Because of the benefits tourism brings','an incredible return on investment','Instagrammability','the perfect medium for visual storytelling'];
  const paragraph = '[BLANK] income and jobs. [BLANK], leaders turned to social media. Tourist visits rose. They called it [BLANK]. Travelers value [BLANK]. Instagram is [BLANK].';
  let i=0;
  const source=paragraph.replace(/\[BLANK\]/g,()=>answers[i++]);
  const fixed=selectShortGaps(paragraph,answers,source,limit);
  expect(fixed.blanks).toHaveLength(5);
  expect(fixed.blanks.every(a=>a.split(' ').length<=limit && source.includes(a))).toBe(true);
  expect(fixed.blanks).not.toContain('Tourism brings');
  expect(fixed.blanks).not.toContain('benefits tourism');
  if(limit===2) expect(fixed.blanks).toContain('visual storytelling');
  expect(fixed.paragraph.replace(/\[BLANK\]/g,()=>fixed.blanks.shift()!)).toBe(source);
});

it('reserves the final survey for Q9 and keeps the business claim separate', () => {
  const body = [
    'Some people prefer to keep their goods for years.',
    'Cheap items often break soon after the first purchase.',
    'Companies rent equipment to customers for a monthly fee.',
    'Young people prefer access to owning many products.',
    'For businesses, renting also has advantages. Monthly billing provides a predictable stream of revenue.',
    'A survey found that consumers want to reduce waste.'
  ].join('\n\n');
  const early = readingPlan(body,'B2',1,5);
  const late = readingPlan(body,'B2',6,10);
  expect(early.cues).toBe(late.cues);
  expect(late.cues).toContain('Q6 local inference: Monthly billing');
  expect(late.bank.join(' ')).not.toContain('survey');
  expect(late.bank.join(' ')).toContain('predictable');
  expect(early.focus).not.toContain(late.proofZone);
});
