import styled, { keyframes } from 'styled-components'

function Loader({ label = 'Loading…' }) {
  return (
    <Wrapper role="status" aria-live="polite">
      <Spinner aria-hidden="true" />
      <span>{label}</span>
    </Wrapper>
  )
}

export default Loader

const spin = keyframes`
  to {
    transform: rotate(360deg);
  }
`

const Wrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 24px 0;
  color: ${({ theme }) => theme.colors.textMuted};
`

const Spinner = styled.span`
  width: 28px;
  height: 28px;
  border: 3px solid ${({ theme }) => theme.colors.border};
  border-top-color: ${({ theme }) => theme.colors.accent};
  border-radius: 50%;
  animation: ${spin} 0.8s linear infinite;
`
