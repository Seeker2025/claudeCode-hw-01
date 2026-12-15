import { useId, useState } from 'react'
import styled from 'styled-components'
import { formatMeasure } from '../api/pokeApi.js'
import { usePokemonDetails } from '../hooks/usePokemonDetails.js'
import ErrorMessage from './ErrorMessage.jsx'
import Loader from './Loader.jsx'
import Modal from './Modal.jsx'
import { StatList, TypeBadge } from './PokemonCard.jsx'

// The large image, or a placeholder if there is none or its file fails to load.
function ArtworkImage({ artwork, name }) {
  const [failed, setFailed] = useState(false)

  if (!artwork || failed) return <NoImage>No image available</NoImage>
  return (
    <Artwork
      src={artwork.src}
      alt={name}
      width="240"
      height="240"
      $pixelated={artwork.pixelated}
      onError={() => setFailed(true)}
    />
  )
}

function PokemonDetailsModal({ pokemon, onClose }) {
  const titleId = useId()
  const { status, error, data } = usePokemonDetails(pokemon?.url ?? null)
  const name = data?.name || pokemon?.name || 'Pokémon'

  return (
    <Modal open={pokemon !== null} onClose={onClose} labelledBy={titleId}>
      {status === 'success' && data ? (
        <Details>
          <ArtworkImage
            key={data.artwork?.src}
            artwork={data.artwork}
            name={name}
          />
          {Number.isFinite(data.id) && (
            <DexNumber>#{String(data.id).padStart(3, '0')}</DexNumber>
          )}
          <Title id={titleId}>{name}</Title>

          <Types aria-label="Types">
            {data.types.length > 0 ? (
              data.types.map((type) => (
                <TypeBadge key={type} $type={type}>
                  {type}
                </TypeBadge>
              ))
            ) : (
              <TypeBadge $type="unknown">Unknown</TypeBadge>
            )}
          </Types>

          <Measures>
            <div>
              <dt>Height</dt>
              <dd>{formatMeasure(data.heightM, 'm')}</dd>
            </div>
            <div>
              <dt>Weight</dt>
              <dd>{formatMeasure(data.weightKg, 'kg')}</dd>
            </div>
          </Measures>

          <StatList stats={data.stats} />
        </Details>
      ) : (
        <>
          <Title id={titleId} $plain>
            {name}
          </Title>
          {status === 'error' ? (
            <>
              <ErrorMessage title="Could not load details" message={error} />
              <TextButton type="button" onClick={onClose}>
                Close
              </TextButton>
            </>
          ) : (
            <Loader label="Loading details…" />
          )}
        </>
      )}
    </Modal>
  )
}

export default PokemonDetailsModal

const Details = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`

const Artwork = styled.img`
  width: 240px;
  height: 240px;
  max-width: 100%;
  object-fit: contain;
  image-rendering: ${({ $pixelated }) => ($pixelated ? 'pixelated' : 'auto')};
`

const NoImage = styled.div`
  display: grid;
  place-items: center;
  width: 240px;
  max-width: 100%;
  height: 240px;
  border: 1px dashed ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius};
  color: ${({ theme }) => theme.colors.textMuted};
`

const DexNumber = styled.span`
  margin-top: 8px;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.textMuted};
`

const Title = styled.h2`
  margin: ${({ $plain }) => ($plain ? '0 48px 8px 0' : '2px 0 12px')};
  font-size: 28px;
  text-transform: capitalize;
`

const Types = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin-bottom: 16px;
`

const Measures = styled.dl`
  display: flex;
  justify-content: center;
  gap: 40px;
  width: 100%;
  margin: 0 0 16px;
  text-align: center;

  dt {
    font-size: 13px;
    color: ${({ theme }) => theme.colors.textMuted};
  }

  dd {
    margin: 2px 0 0;
    font-size: 18px;
    font-weight: 600;
  }
`

const TextButton = styled.button`
  margin-top: 16px;
  padding: 8px 20px;
  border: 0;
  border-radius: ${({ theme }) => theme.radius};
  background: ${({ theme }) => theme.colors.accent};
  color: ${({ theme }) => theme.colors.onAccent};
  font: inherit;
  font-weight: 600;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.accent};
    outline-offset: 2px;
  }
`
