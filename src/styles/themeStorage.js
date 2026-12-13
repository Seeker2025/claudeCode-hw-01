// Reading and saving the chosen theme. Every access to localStorage is
// wrapped in try/catch: it can be missing or throw (privacy modes, blocked
// storage), and the app must still start with the default theme.
//
// Keep THEME_STORAGE_KEY and the values in sync with the inline script
// in index.html, which applies color-scheme before the bundle loads.
export const THEME_STORAGE_KEY = 'theme'
const THEME_MODES = ['light', 'dark']

export function readStoredTheme() {
  try {
    const value = window.localStorage.getItem(THEME_STORAGE_KEY)
    return THEME_MODES.includes(value) ? value : null
  } catch {
    return null
  }
}

export function getSystemTheme() {
  try {
    return window.matchMedia?.('(prefers-color-scheme: light)').matches
      ? 'light'
      : 'dark'
  } catch {
    return 'dark'
  }
}

// Default when nothing valid is stored: follow the OS setting.
export function getInitialTheme() {
  return readStoredTheme() ?? getSystemTheme()
}

export function saveTheme(mode) {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, mode)
  } catch {
    // Storage unavailable: the theme still applies, it just won't persist.
  }
}
