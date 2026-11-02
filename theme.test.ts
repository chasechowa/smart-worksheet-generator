import { describe, expect, it, vi } from 'vitest';
import {
  THEME_COLORS,
  THEME_STORAGE_KEY,
  applyTheme,
  persistTheme,
  readStoredTheme,
  resolveInitialTheme,
  toggleTheme,
} from './theme';

function fakeStorage(initial: Record<string, string> = {}) {
  const data = { ...initial };
  return {
    data,
    getItem: (key: string) => (key in data ? data[key] : null),
    setItem: (key: string, value: string) => {
      data[key] = value;
    },
  };
}

describe('theme preference', () => {
  it('prefers an explicit stored choice over the OS preference', () => {
    expect(resolveInitialTheme('light', true)).toBe('light');
    expect(resolveInitialTheme('dark', false)).toBe('dark');
  });

  it('follows the OS preference when nothing valid is stored', () => {
    expect(resolveInitialTheme(null, true)).toBe('dark');
    expect(resolveInitialTheme(undefined, false)).toBe('light');
    expect(resolveInitialTheme('purple', true)).toBe('dark');
  });

  it('toggles between the two themes', () => {
    expect(toggleTheme('light')).toBe('dark');
    expect(toggleTheme('dark')).toBe('light');
  });

  it('reads only valid stored values', () => {
    expect(readStoredTheme(fakeStorage({ [THEME_STORAGE_KEY]: 'dark' }))).toBe('dark');
    expect(readStoredTheme(fakeStorage({ [THEME_STORAGE_KEY]: 'solarized' }))).toBeNull();
    expect(readStoredTheme(fakeStorage())).toBeNull();
    expect(readStoredTheme({ getItem: () => { throw new Error('blocked'); } })).toBeNull();
  });

  it('persists without throwing when storage is blocked', () => {
    const storage = fakeStorage();
    expect(persistTheme('dark', storage)).toBe(true);
    expect(storage.data[THEME_STORAGE_KEY]).toBe('dark');
    expect(persistTheme('light', { setItem: () => { throw new Error('quota'); } })).toBe(false);
  });

  it('applies the theme to the document root and the theme-color meta', () => {
    const root = { setAttribute: vi.fn(), style: {} as CSSStyleDeclaration };
    const meta = { setAttribute: vi.fn() };

    applyTheme('dark', root as unknown as HTMLElement, meta as unknown as HTMLMetaElement);

    expect(root.setAttribute).toHaveBeenCalledWith('data-theme', 'dark');
    expect(root.style.colorScheme).toBe('dark');
    expect(meta.setAttribute).toHaveBeenCalledWith('content', THEME_COLORS.dark);
  });
});
