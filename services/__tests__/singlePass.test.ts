import { afterEach, expect, it, vi } from 'vitest';
import { generateSectionedWorksheet, ensureFiveBlanks } from '../aiService';
import type { AIConfig, Difficulty } from '../../types';

const config: AIConfig = { provider: 'deepseek', apiKey: 'mock', enabled: true, model: 'deepseek-v4-flash' };
const article = 'Foxes hunt at night. Birds eat fruit. Trees provide shelter and food.';
afterEach(() => vi.unstubAllGlobals());

function simulate(missingBatch = false) {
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
      multipleChoice: Array.from({length: 5}, (_, i) => ({
        id: 'q' + (start+i), question: 'Who hunts?', answer: 'A',
        options: ['Foxes', 'Birds', 'Trees', 'A deliberately much longer alternative here'],
      })),
    } : { summary: { paragraph: article.replace('Foxes', '[BLANK]'), blanks: ['Foxes'] } };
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
