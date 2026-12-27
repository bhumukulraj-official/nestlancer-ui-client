/* Light/dark theme — mirrors the live app's "Switch to dark mode" action
   (global search, screenshot 037). Preference persists in localStorage;
   first visit follows the OS color scheme. index.html applies the same
   logic pre-paint to avoid a flash of the wrong theme. */
export type Theme = 'light' | 'dark'

const KEY = 'nestlancer-theme'
export const THEME_EVENT = 'nestlancer-theme-change'

export function currentTheme(): Theme {
  return typeof document !== 'undefined' && document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
}

export function initialTheme(): Theme {
  try {
    const stored = window.localStorage.getItem(KEY)
    if (stored === 'light' || stored === 'dark') return stored
  } catch { /* private mode — fall through to OS preference */ }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function applyTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme
  try { window.localStorage.setItem(KEY, theme) } catch { /* ignore */ }
  window.dispatchEvent(new CustomEvent<Theme>(THEME_EVENT, { detail: theme }))
}

export function toggleTheme(): Theme {
  const next: Theme = currentTheme() === 'dark' ? 'light' : 'dark'
  applyTheme(next)
  return next
}
