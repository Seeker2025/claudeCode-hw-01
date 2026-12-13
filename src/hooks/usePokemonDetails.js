import { useEffect, useState } from 'react'
import { fetchPokemonDetails, toPokemonDetails } from '../api/pokeApi.js'

// Loads one Pokémon's details by the url from the list's `results`.
// The result is stored together with its url, so a new url reads as
// "loading" right away without resetting state inside the effect.
export function usePokemonDetails(url) {
  const [result, setResult] = useState({ url: null })

  useEffect(() => {
    if (!url) return
    const controller = new AbortController()

    fetchPokemonDetails(url, { signal: controller.signal })
      .then((data) => {
        setResult({ url, status: 'success', data: toPokemonDetails(data) })
      })
      .catch((err) => {
        if (err.name === 'AbortError') return
        console.error('Failed to load Pokémon details:', err)
        setResult({ url, status: 'error', error: err.message })
      })

    return () => {
      controller.abort()
      // Forget the old result, so reopening the same Pokémon shows the
      // loader for a fresh request instead of a stale success or error.
      setResult({ url: null })
    }
  }, [url])

  if (!url) return { status: 'idle', error: null, data: null }
  if (result.url !== url) return { status: 'loading', error: null, data: null }
  return {
    status: result.status,
    error: result.error ?? null,
    data: result.data ?? null,
  }
}
