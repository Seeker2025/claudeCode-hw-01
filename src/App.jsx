import styled from 'styled-components'
import ErrorMessage from './components/ErrorMessage.jsx'
import Loader from './components/Loader.jsx'
import PokemonCard, { PokemonCardError } from './components/PokemonCard.jsx'
import { usePokemonCatalog } from './hooks/usePokemonCatalog.js'

function App() {
  const { status, error, items } = usePokemonCatalog(20)

  return (
    <Wrapper>
      <Title>Pokémon catalog</Title>
      {status === 'loading' && <Loader label="Loading Pokémon…" />}
      {status === 'error' && (
        <ErrorMessage title="Could not load Pokémon" message={error} />
      )}
      {status === 'success' && (
        <CardGrid>
          {items.map((item) =>
            item.status === 'ok' ? (
              <PokemonCard key={item.name} pokemon={item.data} />
            ) : (
              <PokemonCardError
                key={item.name}
                name={item.name}
                message={item.message}
              />
            ),
          )}
        </CardGrid>
      )}
    </Wrapper>
  )
}

export default App

const Wrapper = styled.main`
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
`

const Title = styled.h1`
  margin: 0 0 24px;
  font-size: 32px;
  color: ${({ theme }) => theme.colors.text};
`

const CardGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 16px;
`
