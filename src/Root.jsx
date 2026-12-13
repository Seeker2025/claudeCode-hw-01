import { useState } from 'react'
import { ThemeProvider } from 'styled-components'
import { GlobalStyle } from './styles/GlobalStyle.js'
import { themes } from './styles/theme.js'
import { getInitialTheme, saveTheme } from './styles/themeStorage.js'
import App from './App.jsx'

function Root() {
  // Read synchronously so the very first render already uses the right theme.
  const [mode, setMode] = useState(getInitialTheme)

  function toggleTheme() {
    const next = mode === 'dark' ? 'light' : 'dark'
    setMode(next)
    // Save only an explicit choice, so a cleared storage falls back to the OS.
    saveTheme(next)
  }

  return (
    <ThemeProvider theme={themes[mode]}>
      <GlobalStyle />
      <App mode={mode} onToggleTheme={toggleTheme} />
    </ThemeProvider>
  )
}

export default Root
