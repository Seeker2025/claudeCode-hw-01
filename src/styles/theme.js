// Dark theme "Midnight Blue". All app colors live here.
// WCAG 2.x contrast (AA requires >= 4.5:1 for normal text):
//   text / bg            16.02
//   text / surface       14.64
//   textMuted / bg        6.15
//   textMuted / surface   5.62
//   accent / surface      6.85
//   onAccent / accent     7.49
//   error / bg            7.51
export const theme = {
  colors: {
    bg: '#0D1117',
    surface: '#161B22',
    text: '#E6EDF3',
    textMuted: '#8B949E',
    accent: '#58A6FF',
    onAccent: '#0D1117',
    border: '#30363D',
    error: '#FF7B72',
  },
  radius: '10px',
  shadow: '0 1px 3px rgba(0, 0, 0, 0.4)',

  // Pokémon type badges. Text color is whichever of #0D1117 / #FFFFFF
  // contrasts better with the badge; the lowest pair is 5.58 (poison).
  typeColors: {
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
    unknown: { bg: '#30363D', text: '#E6EDF3' },
  },

  // Stat bars: fill colors and the track behind them.
  stats: {
    hp: '#3FB950',
    attack: '#FF7B72',
    defense: '#58A6FF',
    track: '#30363D',
  },
  statMax: 255,
}
