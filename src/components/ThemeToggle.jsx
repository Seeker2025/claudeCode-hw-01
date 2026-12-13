import styled from 'styled-components'

function ThemeToggle({ mode, onToggle }) {
  const isDark = mode === 'dark'

  return (
    <Button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Dark theme"
      onClick={onToggle}
    >
      <span>Dark theme</span>
      <Track $on={isDark} aria-hidden="true">
        <Thumb $on={isDark}>{isDark ? '☾' : '☀'}</Thumb>
      </Track>
    </Button>
  )
}

export default ThemeToggle

const Button = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 6px 10px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 999px;
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};
  font: inherit;
  font-size: 14px;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.accent};
    outline-offset: 2px;
  }
`

const Track = styled.span`
  position: relative;
  width: 44px;
  height: 24px;
  border-radius: 999px;
  background: ${({ theme, $on }) =>
    $on ? theme.colors.accent : theme.colors.textMuted};
  transition: background 0.2s;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`

const Thumb = styled.span`
  position: absolute;
  top: 2px;
  left: 2px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.bg};
  color: ${({ theme }) => theme.colors.text};
  font-size: 13px;
  line-height: 1;
  transform: translateX(${({ $on }) => ($on ? '20px' : '0')});
  transition: transform 0.2s;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`
