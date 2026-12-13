import { useMemo, useState } from 'react'
import styled from 'styled-components'
import ErrorMessage from './components/ErrorMessage.jsx'
import Loader from './components/Loader.jsx'
import PokemonCard, { PokemonCardError } from './components/PokemonCard.jsx'
import PokemonDetailsModal from './components/PokemonDetailsModal.jsx'
import SearchBar from './components/SearchBar.jsx'
import ThemeToggle from './components/ThemeToggle.jsx'
import { usePokemonCatalog } from './hooks/usePokemonCatalog.js'

function App({ mode, onToggleTheme }) {
  const { status, error, items } = usePokemonCatalog(20)
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(null)

  function openDetails(item) {
    setSelected({ name: item.name, url: item.url })
  }

  const normalized = query.trim().toLowerCase()
  const visibleItems = useMemo(
    () =>
      normalized
        ? items.filter((item) => item.name.toLowerCase().includes(normalized))
        : items,
    [items, normalized],
  )

  return (
    <Wrapper>
      <Header>
        <Title>Pokémon catalog</Title>
        <ThemeToggle mode={mode} onToggle={onToggleTheme} />
      </Header>
      {status === 'loading' && <Loader label="Loading Pokémon…" />}
      {status === 'error' && (
        <ErrorMessage title="Could not load Pokémon" message={error} />
      )}
      {status === 'success' && (
        <>
          <SearchBar
            value={query}
            onChange={setQuery}
            total={items.length}
            shown={visibleItems.length}
          />
          {visibleItems.length === 0 ? (
            <NoResults role="status">
              No Pokémon found for "{query.trim()}"
            </NoResults>
          ) : (
            <CardGrid>
              {visibleItems.map((item) =>
                item.status === 'ok' ? (
                  <PokemonCard
                    key={item.name}
                    pokemon={item.data}
                    onOpen={() => openDetails(item)}
                  />
                ) : (
                  <PokemonCardError
                    key={item.name}
                    name={item.name}
                    message={item.message}
                    onOpen={() => openDetails(item)}
                  />
                ),
              )}
            </CardGrid>
          )}
        </>
      )}
      <PokemonDetailsModal
        pokemon={selected}
        onClose={() => setSelected(null)}
      />
    </Wrapper>
  )
}

export default App

const Wrapper = styled.main`
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
`

const Header = styled.header`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 24px;
`

const Title = styled.h1`
  margin: 0;
  font-size: 32px;
  color: ${({ theme }) => theme.colors.text};
`

const CardGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 16px;
`

const NoResults = styled.p`
  margin: 0;
  padding: 24px 20px;
  border: 1px dashed ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.textMuted};
  text-align: center;
`
