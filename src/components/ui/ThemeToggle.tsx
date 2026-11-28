'use client';

import { useEffect, useState } from 'react';
import { Icon } from './Icon';

export const THEME_STORAGE_KEY = 'bobo-theme';

/**
 * Runs before first paint (inlined in <head>) so a returning visitor who chose
 * dark never sees a flash of the light theme. Light is the default.
 */
export const themeInitScript = `(function(){document.documentElement.classList.add('js');try{if(localStorage.getItem('${THEME_STORAGE_KEY}')==='dark'){document.documentElement.dataset.theme='dark'}}catch(e){}})();`;

type Theme = 'light' | 'dark';

export function ThemeToggle({ className = '', withLabel = false }: { className?: string; withLabel?: boolean }) {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
    // Keep several toggles (header + mobile menu) in sync.
    const sync = () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
    window.addEventListener('themechange', sync);
    return () => window.removeEventListener('themechange', sync);
  }, []);

  const toggle = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    if (next === 'dark') document.documentElement.dataset.theme = 'dark';
    else delete document.documentElement.dataset.theme;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      /* storage unavailable: theme still applies for this visit */
    }
    setTheme(next);
    window.dispatchEvent(new Event('themechange'));
  };

  const isDark = theme === 'dark';
  const label = isDark ? 'Switch to light mode' : 'Switch to dark mode';

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={withLabel ? undefined : label}
      aria-pressed={theme === null ? undefined : isDark}
      title={label}
      className={`inline-flex h-11 items-center justify-center gap-2.5 rounded-[10px] transition-colors duration-300 hover:bg-current/8 ${
        withLabel ? 'px-1 text-[0.875rem] font-medium' : 'w-11'
      } ${className}`}
    >
      {/* Before hydration the icon is hidden to avoid showing the wrong state. */}
      <span className={`relative inline-block h-[18px] w-[18px] ${theme === null ? 'opacity-0' : ''}`}>
        <Icon
          name="sun"
          size={18}
          className={`absolute inset-0 transition-all duration-500 ${isDark ? 'rotate-0 opacity-100' : '-rotate-90 opacity-0'}`}
        />
        <Icon
          name="moon"
          size={18}
          className={`absolute inset-0 transition-all duration-500 ${isDark ? 'rotate-90 opacity-0' : 'rotate-0 opacity-100'}`}
        />
      </span>
      {withLabel && <span>{isDark ? 'Light mode' : 'Dark mode'}</span>}
    </button>
  );
}
