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

// PokeAPI returns height in decimetres and weight in hectograms.
export function toPokemonCard(data) {
  const statValue = (name) =>
    data.stats.find((s) => s.stat.name === name)?.base_stat ?? 0

  return {
    id: data.id,
    name: data.name,
    image: data.sprites.front_default,
    types: data.types.map((t) => t.type.name),
    heightM: data.height / 10,
    weightKg: data.weight / 10,
    stats: {
      hp: statValue('hp'),
      attack: statValue('attack'),
      defense: statValue('defense'),
    },
  }
}
