import { useEffect, useState } from 'react'
import styled from 'styled-components'
import { fetchPokemonList } from './api/pokeApi.js'

function App() {
  const [pokemons, setPokemons] = useState([])
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    fetchPokemonList(20, { signal: controller.signal })
      .then((results) => {
        console.log(
          'PokeAPI OK, first names:',
          results.slice(0, 5).map((p) => p.name),
        )
        console.table(results)
        setPokemons(results)
        setStatus('success')
      })
      .catch((err) => {
        if (err.name === 'AbortError') return
        console.error('PokeAPI request failed:', err)
        setError(err.message)
        setStatus('error')
      })

    return () => controller.abort()
  }, [])

  return (
    <Wrapper>
      <Title>Pokémon list</Title>
      {status === 'loading' && <Message>Loading…</Message>}
      {status === 'error' && <Message $error>Error: {error}</Message>}
      {status === 'success' && (
        <List>
          {pokemons.map((pokemon) => (
            <Item key={pokemon.name}>{pokemon.name}</Item>
          ))}
        </List>
      )}
    </Wrapper>
  )
}

export default App

const Wrapper = styled.main`
  max-width: 960px;
  margin: 0 auto;
  padding: 40px 20px;
`

const Title = styled.h1`
  margin: 0 0 24px;
  font-size: 32px;
  color: ${({ theme }) => theme.colors.text};
`

const Message = styled.p`
  color: ${({ $error, theme }) =>
    $error ? theme.colors.error : theme.colors.textMuted};
`

const List = styled.ul`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 12px;
  margin: 0;
  padding: 0;
  list-style: none;
`

const Item = styled.li`
  padding: 14px 16px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};
  box-shadow: ${({ theme }) => theme.shadow};
  text-transform: capitalize;
  font-weight: 500;
`
