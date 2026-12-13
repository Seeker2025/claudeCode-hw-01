// App themes. All app colors live here.
// WCAG 2.x contrast (AA requires >= 4.5:1 for normal text):
//
//   pair                  dark "Midnight Blue"   light "Daylight"
//   text / bg                    16.02                15.80
//   text / surface               14.64                14.84
//   textMuted / bg                6.15                 6.11
//   textMuted / surface           5.62                 5.74
//   accent / surface              6.85                 4.88
//   onAccent / accent             7.49                 5.19
//   error / bg                    7.51                 5.24
//   error / surface               6.86                 4.93
//
// The details dialog sits on `surface`, so its text reuses the pairs above;
// its close-button ring and focus outline use accent / surface (>= 3:1 for
// non-text UI). `backdrop` only dims the page behind the dialog.

const base = {
  radius: '10px',
  statMax: 255,
}

// Pokémon type badges. Text color is whichever of #0D1117 / #FFFFFF
// contrasts better with the badge; the lowest pair is 5.58 (poison).
// The badges carry their own bg/text pair, so they work in both themes.
const typeColors = {
  normal: { bg: '#A8A77A', text: '#0D1117' },
  fire: { bg: '#EE8130', text: '#0D1117' },
  water: { bg: '#6390F0', text: '#0D1117' },
  electric: { bg: '#F7D02C', text: '#0D1117' },
  grass: { bg: '#7AC74C', text: '#0D1117' },
  ice: { bg: '#96D9D6', text: '#0D1117' },
  fighting: { bg: '#C22E28', text: '#FFFFFF' },
  poison: { bg: '#A33EA1', text: '#FFFFFF' },
  ground: { bg: '#E2BF65', text: '#0D1117' },
  flying: { bg: '#A98FF3', text: '#0D1117' },
  psychic: { bg: '#F95587', text: '#0D1117' },
  bug: { bg: '#A6B91A', text: '#0D1117' },
  rock: { bg: '#B6A136', text: '#0D1117' },
  ghost: { bg: '#735797', text: '#FFFFFF' },
  dragon: { bg: '#6F35FC', text: '#FFFFFF' },
  dark: { bg: '#705746', text: '#FFFFFF' },
  steel: { bg: '#B7B7CE', text: '#0D1117' },
  fairy: { bg: '#D685AD', text: '#0D1117' },
}

export const darkTheme = {
  ...base,
  mode: 'dark',
  colors: {
    bg: '#0D1117',
    surface: '#161B22',
    text: '#E6EDF3',
    textMuted: '#8B949E',
    accent: '#58A6FF',
    onAccent: '#0D1117',
    border: '#30363D',
    error: '#FF7B72',
    backdrop: 'rgba(1, 4, 9, 0.8)',
  },
  shadow: '0 1px 3px rgba(0, 0, 0, 0.4)',
  typeColors: {
    ...typeColors,
    unknown: { bg: '#30363D', text: '#E6EDF3' }, // 10.33
  },
  // Stat bars: fill colors and the track behind them.
  stats: {
    hp: '#3FB950',
    attack: '#FF7B72',
    defense: '#58A6FF',
    track: '#30363D',
  },
}

export const lightTheme = {
  ...base,
  mode: 'light',
  colors: {
    bg: '#FFFFFF',
    surface: '#F6F8FA',
    text: '#1F2328',
    textMuted: '#59636E',
    accent: '#0969DA',
    onAccent: '#FFFFFF',
    border: '#D1D9E0',
    error: '#D1242F',
    backdrop: 'rgba(31, 35, 40, 0.5)',
  },
  shadow: '0 1px 3px rgba(31, 35, 40, 0.12)',
  typeColors: {
    ...typeColors,
    unknown: { bg: '#D1D9E0', text: '#1F2328' }, // 11.07
  },
  stats: {
    hp: '#1A7F37',
    attack: '#CF222E',
    defense: '#0969DA',
    track: '#D1D9E0',
  },
}

export const themes = { dark: darkTheme, light: lightTheme }
