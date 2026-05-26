import { useEffect, useState } from 'react'

import Header from './components/Header'
import PokeCard from './components/PokeCard'
import SideNav from './components/SideNav'

const THEME_STORAGE_KEY = 'pokedex-theme'

function getInitialTheme() {
  if (typeof window === 'undefined') {
    return 'dark'
  }

  return window.localStorage.getItem(THEME_STORAGE_KEY) === 'light' ? 'light' : 'dark'
}

function App() {
  const [selectedPokemon, setSelectedPokemon] = useState(0)
  const [showSideMenu, setShowSideMenu] = useState(false)
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem(THEME_STORAGE_KEY, theme)
  }, [theme])

  function handleToggleMenu() {
    setShowSideMenu((currentValue) => !currentValue)
  }

  function handleCloseMenu() {
    setShowSideMenu(true)
  }

  function handleToggleTheme() {
    setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'))
  }

  return (
    <>
      <Header
        handleToggleMenu={handleToggleMenu}
        handleToggleTheme={handleToggleTheme}
        theme={theme}
      />
      <SideNav
        handleCloseMenu={handleCloseMenu}
        handleToggleTheme={handleToggleTheme}
        selectedPokemon={selectedPokemon}
        setSelectedPokemon={setSelectedPokemon}
        showSideMenu={showSideMenu}
        theme={theme}
      />
      <PokeCard selectedPokemon={selectedPokemon} />
    </>
  )
}

export default App
