import { describe, expect, it } from 'vitest';
import { buildWritingSectionPrompt, findWritingKeyProblems } from '../aiService';
import type { GenerationOptions } from '../../types';

const options: GenerationOptions = {
  summary: false,
  mc: false,
  sentenceInsertion: false,
  syntaxDeconstruction: false,
  writing_expansion: false,
  writing_keywords: false,
  writing_qa: true,
  writing_critical: true,
};

describe('writing model answers', () => {
  it('asks for complete Q&A and critical-thinking answers, not IDs', () => {
    const prompt = buildWritingSectionPrompt('Article text', 'B2', options);
    expect(prompt).toContain('Never use question IDs');
    expect(prompt).toContain('COMPLETE model answer');
  });

  it('asks for a keyword model paragraph', () => {
    const prompt = buildWritingSectionPrompt('Article text', 'B2', {
      ...options,
      writing_qa: false,
      writing_critical: false,
      writing_keywords: true,
    });
    expect(prompt).toContain('keys.keywords');
    expect(prompt).toContain('model paragraph');
  });

  it('flags a missing keyword model paragraph', () => {
    const problems = findWritingKeyProblems({
      writingWorkshop: {
        keywords: ['linear economy', 'circular economy', 'raw materials', 'refurbishing', 'e-waste'],
      },
      keys: {},
    }, { ...options, writing_qa: false, writing_critical: false, writing_keywords: true });

    expect(problems.some(problem => /keys\.keywords/.test(problem))).toBe(true);
  });

  it('accepts a keyword paragraph that uses every keyword', () => {
    const paragraph = 'The linear economy turns raw materials into goods that are thrown away, while the circular economy keeps them in use through refurbishing and by reducing e-waste.';
    const problems = findWritingKeyProblems({
      writingWorkshop: {
        keywords: ['linear economy', 'circular economy', 'raw materials', 'refurbishing', 'e-waste'],
      },
      keys: { keywords: paragraph },
    }, { ...options, writing_qa: false, writing_critical: false, writing_keywords: true });

    expect(problems).toEqual([]);
  });

  it('flags placeholder Q&A answers and an empty critical answer', () => {
    const problems = findWritingKeyProblems({
      writingWorkshop: {
        qaChain: ['Q1?', 'Q2?', 'Q3?', 'Q4?'],
        criticalThinking: 'Evaluate the policy.',
      },
      keys: {
        qa: ['q1', 'q2', 'q3', 'q4'],
        critical: '',
      },
    }, options);

    expect(problems.some(problem => /keys\.qa\[0\]/.test(problem))).toBe(true);
    expect(problems.some(problem => /keys\.critical/.test(problem))).toBe(true);
  });

  it('accepts complete answers', () => {
    const longAnswer = 'Owning a phone is no longer necessary because usership services let people pay only for the time they need the product, which reduces both cost and waste.';
    const problems = findWritingKeyProblems({
      writingWorkshop: {
        qaChain: ['Q1?', 'Q2?', 'Q3?', 'Q4?'],
        criticalThinking: 'Evaluate the policy.',
      },
      keys: {
        qa: [longAnswer, longAnswer, longAnswer, longAnswer],
        critical: 'The policy succeeds because it shifts responsibility to producers, but it also risks higher prices for consumers who depend on cheap goods.',
      },
    }, options);

    expect(problems).toEqual([]);
  });
});
