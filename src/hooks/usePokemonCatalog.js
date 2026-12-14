import { useEffect, useState } from 'react'
import {
  fetchPokemonDetails,
  fetchPokemonList,
  toPokemonCard,
} from '../api/pokeApi.js'

export function usePokemonCatalog(limit = 20) {
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState(null)
  const [items, setItems] = useState([])

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller

    async function load() {
      try {
        const list = await fetchPokemonList(limit, { signal })
        const settled = await Promise.allSettled(
          list.map((p) => fetchPokemonDetails(p.url, { signal })),
        )
        if (signal.aborted) return

        const cards = settled.map((result, i) => {
          const { name, url } = list[i]
          if (result.status === 'fulfilled') {
            try {
              return { name, url, status: 'ok', data: toPokemonCard(result.value) }
            } catch (err) {
              console.error(`Unexpected details shape for ${name}:`, err)
              return { name, url, status: 'error', message: err.message }
            }
          }
          console.error(`Failed to load details for ${name}:`, result.reason)
          return { name, url, status: 'error', message: result.reason?.message }
        })

        setItems(cards)
        setStatus('success')
      } catch (err) {
        if (err.name === 'AbortError') return
        console.error('PokeAPI request failed:', err)
        setError(err.message)
        setStatus('error')
      }
    }

    load()
    return () => controller.abort()
  }, [limit])

  return { status, error, items }
}
