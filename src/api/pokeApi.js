const BASE_URL = 'https://pokeapi.co/api/v2'

export async function fetchPokemonList(limit = 20, { signal } = {}) {
  const res = await fetch(`${BASE_URL}/pokemon?limit=${limit}`, { signal })
  if (!res.ok) {
    throw new Error(`PokeAPI responded with ${res.status} ${res.statusText}`)
  }
  const data = await res.json()
  return data.results
}
