import React from 'react';
import type { Theme } from '../theme';
import { Icon } from './Icon';

interface ThemeToggleProps {
  theme: Theme;
  onChange: (theme: Theme) => void;
  /** Icon-only variant for tight spots (mobile nav). */
  compact?: boolean;
  className?: string;
}

/**
 * Light / dark switch for the workspace shell.
 *
 * It only changes the app chrome — the worksheet paper, print output and the
 * HTML/PDF exports are intentionally fixed to a light, ink-on-paper look.
 */
export const ThemeToggle: React.FC<ThemeToggleProps> = ({ theme, onChange, compact = false, className = '' }) => (
  <div
    className={`swg-theme-toggle ${className}`}
    role="group"
    aria-label="Colour theme"
  >
    {(['light', 'dark'] as const).map(option => {
      const active = theme === option;
      const label = option === 'light' ? 'Light' : 'Dark';
      return (
        <button
          key={option}
          type="button"
          aria-pressed={active}
          aria-label={option === 'light' ? 'Light mode' : 'Dark mode'}
          title={option === 'light' ? 'Light mode' : 'Dark mode'}
          onClick={() => onChange(option)}
          className="swg-theme-toggle__option"
        >
          <Icon name={option === 'light' ? 'sun' : 'moon'} size={compact ? 13 : 14} />
          {!compact && <span>{label}</span>}
        </button>
      );
    })}
  </div>
);

export default ThemeToggle;
