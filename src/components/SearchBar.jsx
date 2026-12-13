import { useId, useRef } from 'react'
import styled from 'styled-components'

function SearchBar({ value, onChange, total, shown }) {
  const inputId = useId()
  const inputRef = useRef(null)
  const isFiltering = value.trim() !== ''

  function handleClear() {
    onChange('')
    inputRef.current?.focus()
  }

  return (
    <Wrapper>
      <VisuallyHidden as="label" htmlFor={inputId}>
        Search by name
      </VisuallyHidden>
      <Field>
        <Input
          ref={inputRef}
          id={inputId}
          type="search"
          placeholder="Search Pokémon by name…"
          autoComplete="off"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        {value !== '' && (
          <ClearButton
            type="button"
            aria-label="Clear search"
            onClick={handleClear}
          >
            ×
          </ClearButton>
        )}
      </Field>
      <Counter aria-live="polite">
        {isFiltering ? `Showing ${shown} of ${total}` : ''}
      </Counter>
    </Wrapper>
  )
}

export default SearchBar

const Wrapper = styled.div`
  margin-bottom: 20px;
`

const VisuallyHidden = styled.span`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
`

const Field = styled.div`
  position: relative;
  max-width: 420px;
`

const Input = styled.input`
  width: 100%;
  box-sizing: border-box;
  padding: 10px 40px 10px 14px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};
  font: inherit;
  font-size: 16px;

  &::placeholder {
    color: ${({ theme }) => theme.colors.textMuted};
  }

  &::-webkit-search-cancel-button {
    appearance: none;
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.accent};
    outline-offset: 1px;
    border-color: ${({ theme }) => theme.colors.accent};
  }
`

const ClearButton = styled.button`
  position: absolute;
  top: 50%;
  right: 6px;
  transform: translateY(-50%);
  width: 28px;
  height: 28px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 20px;
  line-height: 1;
  cursor: pointer;

  &:hover {
    color: ${({ theme }) => theme.colors.text};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.accent};
    color: ${({ theme }) => theme.colors.text};
  }
`

const Counter = styled.p`
  min-height: 1.2em;
  margin: 6px 0 0;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.textMuted};
`
