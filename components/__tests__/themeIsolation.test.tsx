import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { renderToStaticMarkup } from 'react-dom/server';
import TestPreview from '../TestPreview';
import type { AppSettings, WorksheetData } from '../../types';

/**
 * The worksheet is paper: it must never be themed. These tests lock the two
 * ways dark mode could leak into the sheet (and therefore into print / PDF):
 *   1. the rendered worksheet markup must not reference theme state;
 *   2. app.css must not target the paper from any dark rule;
 *   3. the standalone export documents must not contain theme tokens at all.
 */

const root = process.cwd();
const appCss = readFileSync(path.join(root, 'app.css'), 'utf8');

const data: WorksheetData = {
  title: 'Theme isolation',
  articleSnippet: 'A short article body used only for rendering.',
  summary: { paragraph: 'One [BLANK] two [BLANK].', blanks: ['a', 'b'] },
  multipleChoice: [
    {
      id: 'q1',
      type: 'Inference',
      question: 'What does the author imply?',
      options: ['A one', 'B two', 'C three', 'D four'],
      answer: 'A',
      explanation: 'Because the text says so.',
    },
  ],
  syntaxDeconstruction: [{ id: 's1', original: 'The quick fox jumps.', answer: 'Subject: fox' }],
  writingWorkshop: { expansion: [], keywords: [], qaChain: [], criticalThinking: '' },
  keys: { summary: ['a', 'b'], mc: { q1: 'A' }, syntaxDeconstruction: [], expansion: [], keywords: '', qa: [], critical: '' },
};

const settings = { difficulty: 'B2', watermarkText: 'OTIA', teacherName: '', showKeys: true } as AppSettings;

const visibleSections = new Set(['summary', 'mc', 'syntaxDeconstruction', 'writing', 'keys']);

function render(viewMode: 'editor' | 'print-std' | 'print-compact' | 'pdf'): string {
  return renderToStaticMarkup(
    <TestPreview
      data={data}
      settings={settings}
      visibleSections={visibleSections}
      sectionOrder={['summary', 'mc', 'syntaxDeconstruction', 'writing']}
      viewMode={viewMode}
    />,
  );
}

describe('theme isolation for the worksheet paper', () => {
  it.each(['editor', 'print-std', 'print-compact', 'pdf'] as const)(
    'renders %s without theme state or theme tokens',
    viewMode => {
      const html = render(viewMode);
      expect(html).not.toContain('data-theme');
      expect(html).not.toContain('var(--swg');
      expect(html).not.toContain('swg-');
      expect(html).not.toMatch(/dark:/);
    },
  );

  it('keeps every dark rule inside the app chrome', () => {
    const css = appCss.replace(/\/\*[\s\S]*?\*\//g, '');
    const darkSelectors = [...css.matchAll(/([^{}]*\[data-theme='dark'\][^{}]*)\{/g)].map(match =>
      match[1].replace(/\s+/g, ' ').trim(),
    );

    expect(darkSelectors.length).toBeGreaterThan(0);
    darkSelectors.forEach(selector => {
      expect(selector).not.toMatch(/paper|worksheet|insertion-marker|summary-blank|preview-/i);
      if (!selector.includes('.swg-chrome')) {
        // Only the token block itself and document-level roots may be themed
        // without the chrome marker.
        expect(selector).toMatch(/^\[data-theme='dark'\](\s*(#root|html|body|\.swg-app-root))?$/);
      }
    });
  });

  it('re-anchors the preview frame to light rendering', () => {
    expect(appCss).toMatch(/\.swg-paper-frame\s*\{[^}]*color-scheme:\s*light/);
    expect(appCss).toMatch(/\.swg-paper-frame\s*\{[^}]*color:\s*#111827/);
  });

  it('forces white paper when printing from a dark workspace', () => {
    const printBlock = appCss.slice(appCss.indexOf('@media print'));
    expect(printBlock).toContain('background: #ffffff !important');
    expect(printBlock).toContain('color: #000000 !important');
  });

  it('keeps the export stylesheet limited to the worksheet component', () => {
    const exportConfig = readFileSync(path.join(root, 'tailwind-export.config.js'), 'utf8');
    const content = [...exportConfig.matchAll(/'([^']+)'/g)].map(match => match[1]);
    expect(content).toContain('./components/TestPreview.tsx');
    expect(content.some(entry => entry.includes('App.tsx'))).toBe(false);
    expect(content.some(entry => entry.includes('components/**'))).toBe(false);
  });

  it('keeps the standalone export stylesheet free of theme rules', () => {
    const exportCss = readFileSync(path.join(root, 'public', 'export-tailwind.css'), 'utf8');
    expect(exportCss).not.toContain('[data-theme');
    expect(exportCss).not.toContain('--swg');
    expect(exportCss).not.toContain('prefers-color-scheme');
  });

  it('does not load Tailwind, theme CSS or icon fonts from a CDN', () => {
    const html = readFileSync(path.join(root, 'index.html'), 'utf8');
    expect(html).not.toContain('cdn.tailwindcss.com');
    expect(html).not.toContain('cdnjs.cloudflare.com');
    expect(html).toContain('/app-tailwind.css');
    expect(html).toContain('/theme-bootstrap.js');
  });
});
