/**
 * Theme helpers for the workspace shell.
 *
 * The chosen theme is user workspace state, not worksheet data, so it is kept
 * out of AppSettings / project snapshots and stored on its own key.
 *
 * The worksheet paper is deliberately not themed: exports and print always run
 * on white paper. See app.css (`.swg-paper-frame`) and the theme isolation test.
 */

export type Theme = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'swg_theme';

export const THEME_COLORS: Record<Theme, string> = {
  light: '#eef2f7',
  dark: '#0b1220',
};

/** Stored choice wins; otherwise follow the OS preference. */
export function resolveInitialTheme(stored: string | null | undefined, prefersDark: boolean): Theme {
  if (stored === 'light' || stored === 'dark') return stored;
  return prefersDark ? 'dark' : 'light';
}

export function toggleTheme(theme: Theme): Theme {
  return theme === 'dark' ? 'light' : 'dark';
}

/** Reads the saved theme without throwing when storage is unavailable. */
export function readStoredTheme(storage: Pick<Storage, 'getItem'> | null | undefined): Theme | null {
  try {
    const raw = storage?.getItem(THEME_STORAGE_KEY);
    return raw === 'light' || raw === 'dark' ? raw : null;
  } catch {
    return null;
  }
}

export function persistTheme(
  theme: Theme,
  storage: Pick<Storage, 'setItem'> | null | undefined,
): boolean {
  try {
    storage?.setItem(THEME_STORAGE_KEY, theme);
    return true;
  } catch {
    return false;
  }
}

/** Applies the theme to <html>; safe to call repeatedly. */
export function applyTheme(theme: Theme, root: HTMLElement, meta?: HTMLMetaElement | null): void {
  root.setAttribute('data-theme', theme);
  root.style.colorScheme = theme;
  meta?.setAttribute('content', THEME_COLORS[theme]);
}

/** Initial theme for the browser, without touching the DOM. */
export function detectInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'light';
  const stored = readStoredTheme(window.localStorage);
  const prefersDark =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches;
  return resolveInitialTheme(stored, prefersDark);
}
