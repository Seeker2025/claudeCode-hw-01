import styled from 'styled-components'
import { formatMeasure } from '../api/pokeApi.js'

const STAT_LABELS = [
  ['hp', 'HP'],
  ['attack', 'Attack'],
  ['defense', 'Defense'],
]

function PokemonCard({ pokemon, onOpen }) {
  const { id, name, image, types, heightM, weightKg, stats } = pokemon

  return (
    <Card>
      <Sprite src={image} alt={name} width="96" height="96" loading="lazy" />
      <Number>#{String(id).padStart(3, '0')}</Number>
      <Name>
        <OpenButton type="button" aria-haspopup="dialog" onClick={onOpen}>
          {name}
        </OpenButton>
      </Name>

      <Types>
        {types.map((type) => (
          <TypeBadge key={type} $type={type}>
            {type}
          </TypeBadge>
        ))}
      </Types>

      <Measures>
        <div>
          <dt>Height</dt>
          <dd>{formatMeasure(heightM, 'm')}</dd>
        </div>
        <div>
          <dt>Weight</dt>
          <dd>{formatMeasure(weightKg, 'kg')}</dd>
        </div>
      </Measures>

      <StatList stats={stats} />
    </Card>
  )
}

export function PokemonCardError({ name, message, onOpen }) {
  return (
    <Card $error>
      <Name>
        <OpenButton type="button" aria-haspopup="dialog" onClick={onOpen}>
          {name}
        </OpenButton>
      </Name>
      <ErrorText>Failed to load details</ErrorText>
      {message && <Muted>{message}</Muted>}
    </Card>
  )
}

// HP / Attack / Defense as a number and a bar. Shared with the details dialog.
export function StatList({ stats }) {
  return (
    <Stats>
      {STAT_LABELS.map(([key, label]) => (
        <StatRow key={key}>
          <StatLabel>{label}</StatLabel>
          <StatValue>{stats[key]}</StatValue>
          <StatTrack>
            <StatFill $stat={key} $value={stats[key]} />
          </StatTrack>
        </StatRow>
      ))}
    </Stats>
  )
}

export default PokemonCard

const Card = styled.article`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16px;
  border: 1px solid
    ${({ theme, $error }) => ($error ? theme.colors.error : theme.colors.border)};
  border-radius: ${({ theme }) => theme.radius};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};
  box-shadow: ${({ theme }) => theme.shadow};
  cursor: pointer;

  &:hover {
    border-color: ${({ theme, $error }) =>
      $error ? theme.colors.error : theme.colors.accent};
  }

  &:has(:focus-visible) {
    outline: 2px solid ${({ theme }) => theme.colors.accent};
    outline-offset: 2px;
  }
`

// The card's name is its button; ::after stretches the click area over the
// whole card, so there are no block elements inside the <button>.
const OpenButton = styled.button`
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  text-transform: inherit;
  cursor: pointer;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: ${({ theme }) => theme.radius};
  }

  &:focus-visible {
    outline: none;
  }
`

const Sprite = styled.img`
  width: 120px;
  height: 120px;
  image-rendering: pixelated;
`

const Number = styled.span`
  font-size: 13px;
  color: ${({ theme }) => theme.colors.textMuted};
`

const Name = styled.h2`
  margin: 2px 0 10px;
  font-size: 20px;
  text-transform: capitalize;
`

const Types = styled.div`
  display: flex;
  gap: 6px;
  margin-bottom: 12px;
`

export const TypeBadge = styled.span`
  padding: 3px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  text-transform: capitalize;
  background: ${({ theme, $type }) =>
    (theme.typeColors[$type] ?? theme.typeColors.unknown).bg};
  color: ${({ theme, $type }) =>
    (theme.typeColors[$type] ?? theme.typeColors.unknown).text};
`

const Measures = styled.dl`
  display: flex;
  justify-content: center;
  gap: 24px;
  width: 100%;
  margin: 0 0 12px;
  text-align: center;

  dt {
    font-size: 12px;
    color: ${({ theme }) => theme.colors.textMuted};
  }

  dd {
    margin: 2px 0 0;
    font-weight: 600;
  }
`

const Stats = styled.div`
  display: grid;
  gap: 6px;
  width: 100%;
`

const StatRow = styled.div`
  display: grid;
  grid-template-columns: 60px 32px 1fr;
  align-items: center;
  gap: 8px;
  font-size: 13px;
`

const StatLabel = styled.span`
  color: ${({ theme }) => theme.colors.textMuted};
`

const StatValue = styled.span`
  font-weight: 600;
  text-align: right;
`

const StatTrack = styled.div`
  height: 6px;
  border-radius: 3px;
  background: ${({ theme }) => theme.stats.track};
  overflow: hidden;
`

const StatFill = styled.div`
  height: 100%;
  width: ${({ theme, $value }) =>
    Math.min(100, ($value / theme.statMax) * 100)}%;
  background: ${({ theme, $stat }) => theme.stats[$stat]};
`

const ErrorText = styled.p`
  margin: 0 0 6px;
  color: ${({ theme }) => theme.colors.error};
`

const Muted = styled.p`
  margin: 0;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.textMuted};
`
