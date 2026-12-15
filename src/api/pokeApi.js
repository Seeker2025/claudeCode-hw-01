const BASE_URL = 'https://pokeapi.co/api/v2'

export async function fetchPokemonList(limit = 20, { signal } = {}) {
  const res = await fetch(`${BASE_URL}/pokemon?limit=${limit}`, { signal })
  if (!res.ok) {
    throw new Error(`PokeAPI responded with ${res.status} ${res.statusText}`)
  }
  const data = await res.json()
  return data.results
}

export async function fetchPokemonDetails(url, { signal } = {}) {
  const res = await fetch(url, { signal })
  if (!res.ok) {
    throw new Error(`PokeAPI responded with ${res.status} ${res.statusText}`)
  }
  return res.json()
}

// Decimetres -> metres, hectograms -> kilograms. A missing value stays null:
// null / 10 would be 0, which looks like real data.
function tenth(value) {
  return Number.isFinite(value) ? value / 10 : null
}

// Metres / kilograms with at most one decimal; "Unknown" if missing.
export function formatMeasure(value, unit) {
  if (!Number.isFinite(value)) return 'Unknown'
  return `${value.toLocaleString('en', { maximumFractionDigits: 1 })} ${unit}`
}

// PokeAPI returns height in decimetres and weight in hectograms.
export function toPokemonCard(data) {
  const statValue = (name) =>
    data.stats.find((s) => s.stat.name === name)?.base_stat ?? 0

  return {
    id: data.id,
    name: data.name,
    image: data.sprites.front_default,
    types: data.types.map((t) => t.type.name),
    heightM: tenth(data.height),
    weightKg: tenth(data.weight),
    stats: {
      hp: statValue('hp'),
      attack: statValue('attack'),
      defense: statValue('defense'),
    },
  }
}

// Large image for the details dialog: official artwork first, then the
// HOME render, then the small pixel sprite (shown scaled up), else null.
export function pickArtwork(sprites) {
  const official = sprites?.other?.['official-artwork']?.front_default
  if (official) return { src: official, pixelated: false }
  const home = sprites?.other?.home?.front_default
  if (home) return { src: home, pixelated: false }
  const sprite = sprites?.front_default
  if (sprite) return { src: sprite, pixelated: true }
  return null
}

export function toPokemonDetails(data) {
  return { ...toPokemonCard(data), artwork: pickArtwork(data.sprites) }
}
