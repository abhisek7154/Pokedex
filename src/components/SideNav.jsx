import { useDeferredValue, useEffect, useRef, useState } from 'react'

import {
  buildPokemonDirectory,
  formatFilterLabel,
  formatPokedexNumber,
  getFallbackPokemonDirectory,
  getPokemonNumberFromUrl,
  getGenerationLabel,
  normalizePokemonText,
  POKEAPI_BASE_URL,
  POKEMON_DIRECTORY_CACHE_KEY,
  POKEMON_DIRECTORY_REQUEST_LIMIT,
  POKEMON_LIST_PAGE_SIZE,
  pokemonTypeOptions,
  readJSONStorage,
  writeJSONStorage,
} from '../utils'

async function fetchPokemonDirectory() {
  const speciesResponse = await fetch(
    `${POKEAPI_BASE_URL}pokemon-species?limit=${POKEMON_DIRECTORY_REQUEST_LIMIT}&offset=0`,
  )

  if (!speciesResponse.ok) {
    throw new Error('Unable to fetch the Pokedex directory.')
  }

  const speciesData = await speciesResponse.json()
  const typeLookup = {}

  speciesData.results.forEach((pokemonSpecies) => {
    const number = getPokemonNumberFromUrl(pokemonSpecies.url)

    if (number) {
      typeLookup[number] = []
    }
  })

  const typeResponses = await Promise.all(
    pokemonTypeOptions.map(async (type) => {
      const response = await fetch(`${POKEAPI_BASE_URL}type/${type}`)

      if (!response.ok) {
        throw new Error(`Unable to fetch the ${type} type index.`)
      }

      return {
        type,
        typeData: await response.json(),
      }
    }),
  )

  typeResponses.forEach(({ type, typeData }) => {
    typeData.pokemon.forEach((pokemonEntry) => {
      const number = getPokemonNumberFromUrl(pokemonEntry.pokemon.url)

      if (!number || !typeLookup[number] || typeLookup[number].includes(type)) {
        return
      }

      typeLookup[number].push(type)
    })
  })

  return buildPokemonDirectory(speciesData.results, typeLookup)
}

export default function SideNav(props) {
  const {
    selectedPokemon,
    setSelectedPokemon,
    handleCloseMenu,
    handleToggleTheme,
    showSideMenu,
    theme,
  } = props

  const [searchValue, setSearchValue] = useState('')
  const [selectedType, setSelectedType] = useState('all')
  const [selectedGeneration, setSelectedGeneration] = useState('all')
  const [sortValue, setSortValue] = useState('number')
  const [pokemonDirectory, setPokemonDirectory] = useState(() => {
    return readJSONStorage(POKEMON_DIRECTORY_CACHE_KEY, null)?.pokemon ?? []
  })
  const [loadingDirectory, setLoadingDirectory] = useState(() => {
    const cachedDirectory = readJSONStorage(POKEMON_DIRECTORY_CACHE_KEY, null)?.pokemon
    return !(cachedDirectory?.length)
  })
  const [directoryError, setDirectoryError] = useState('')
  const [visibleCount, setVisibleCount] = useState(POKEMON_LIST_PAGE_SIZE)

  const navRef = useRef(null)
  const deferredSearchValue = useDeferredValue(searchValue)
  const normalizedSearchValue = normalizePokemonText(deferredSearchValue)

  useEffect(() => {
    if (pokemonDirectory.length) {
      return
    }

    let isMounted = true

    async function loadPokemonDirectory() {
      try {
        setDirectoryError('')
        setLoadingDirectory(true)

        const directory = await fetchPokemonDirectory()

        if (!isMounted) {
          return
        }

        setPokemonDirectory(directory)
        writeJSONStorage(POKEMON_DIRECTORY_CACHE_KEY, { pokemon: directory })
      } catch (error) {
        if (!isMounted) {
          return
        }

        console.error(error)
        setDirectoryError('Unable to refresh the full Pok\u00e9dex right now.')
        setPokemonDirectory(getFallbackPokemonDirectory())
      } finally {
        if (isMounted) {
          setLoadingDirectory(false)
        }
      }
    }

    loadPokemonDirectory()

    return () => {
      isMounted = false
    }
  }, [pokemonDirectory.length])

  useEffect(() => {
    setVisibleCount(POKEMON_LIST_PAGE_SIZE)

    if (navRef.current) {
      navRef.current.scrollTop = 0
    }
  }, [searchValue, selectedType, selectedGeneration, sortValue])

  const availableGenerations = []

  pokemonDirectory.forEach((pokemon) => {
    if (pokemon.generation && !availableGenerations.includes(pokemon.generation)) {
      availableGenerations.push(pokemon.generation)
    }
  })

  availableGenerations.sort((firstGeneration, secondGeneration) => firstGeneration - secondGeneration)

  let filteredPokemon = pokemonDirectory.filter((pokemon) => {
    if (normalizedSearchValue && !pokemon.searchIndex.includes(normalizedSearchValue)) {
      return false
    }

    if (selectedType !== 'all' && !pokemon.types.includes(selectedType)) {
      return false
    }

    if (selectedGeneration !== 'all' && pokemon.generation !== Number(selectedGeneration)) {
      return false
    }

    return true
  })

  filteredPokemon = [...filteredPokemon].sort((firstPokemon, secondPokemon) => {
    if (sortValue === 'alphabetical') {
      return firstPokemon.displayName.localeCompare(secondPokemon.displayName)
    }

    return firstPokemon.number - secondPokemon.number
  })

  const visiblePokemon = filteredPokemon.slice(0, visibleCount)
  const hasMorePokemon = visiblePokemon.length < filteredPokemon.length
  const filtersAreActive = searchValue || selectedType !== 'all' || selectedGeneration !== 'all' || sortValue !== 'number'
  const themeIcon = theme === 'dark' ? 'fa-sun' : 'fa-moon'
  const themeLabel = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'

  function handleNavScroll(event) {
    const { scrollTop, clientHeight, scrollHeight } = event.currentTarget

    if (scrollTop + clientHeight >= scrollHeight - 160) {
      setVisibleCount((currentCount) => Math.min(currentCount + POKEMON_LIST_PAGE_SIZE, filteredPokemon.length))
    }
  }

  function handleResetFilters() {
    setSearchValue('')
    setSelectedType('all')
    setSelectedGeneration('all')
    setSortValue('number')
  }

  return (
    <nav ref={navRef} onScroll={handleNavScroll} className={` ${!showSideMenu ? ' open' : ''}`}>
      <div className={`header ${!showSideMenu ? ' open' : ''}`}>
        <button onClick={handleCloseMenu} className="open-nav-button">
          <i className="fa-solid fa-left-long"></i>
        </button>
        <h1 className="text-gradient">{'Pok\u00e9dex'}</h1>
        <button
          type="button"
          className="theme-toggle"
          aria-label={themeLabel}
          title={themeLabel}
          onClick={handleToggleTheme}
        >
          <i className={`fa-solid ${themeIcon}`}></i>
        </button>
      </div>

      <div className="card nav-filters">
        <input
          aria-label="Search Pokemon by name or number"
          className="nav-field nav-search-input"
          placeholder="E.g 001 or Bulba..."
          spellCheck={false}
          value={searchValue}
          onChange={(event) => {
            setSearchValue(event.target.value)
          }}
        />

        <div className="nav-control-group">
          <label htmlFor="pokemon-type-filter">Type</label>
          <select
            className="nav-field"
            id="pokemon-type-filter"
            value={selectedType}
            onChange={(event) => {
              setSelectedType(event.target.value)
            }}
          >
            <option value="all">All Types</option>
            {pokemonTypeOptions.map((type) => {
              return (
                <option key={type} value={type}>
                  {formatFilterLabel(type)}
                </option>
              )
            })}
          </select>
        </div>

        <div className="nav-control-group">
          <label htmlFor="pokemon-generation-filter">Generation</label>
          <select
            className="nav-field"
            id="pokemon-generation-filter"
            value={selectedGeneration}
            onChange={(event) => {
              setSelectedGeneration(event.target.value)
            }}
          >
            <option value="all">All Generations</option>
            {availableGenerations.map((generationNumber) => {
              return (
                <option key={generationNumber} value={generationNumber}>
                  {getGenerationLabel(generationNumber)}
                </option>
              )
            })}
          </select>
        </div>

        <div className="nav-control-group">
          <label htmlFor="pokemon-sort-filter">Sort</label>
          <select
            className="nav-field"
            id="pokemon-sort-filter"
            value={sortValue}
            onChange={(event) => {
              setSortValue(event.target.value)
            }}
          >
            <option value="number">Number</option>
            <option value="alphabetical">Alphabetical</option>
          </select>
        </div>

        <div className="nav-actions">
          <p className="nav-meta">
            {loadingDirectory ? 'Loading Pok\u00e9dex...' : `${filteredPokemon.length} of ${pokemonDirectory.length} Pok\u00e9mon`}
          </p>
          <button
            type="button"
            className="button-card nav-reset-button"
            disabled={!filtersAreActive}
            onClick={handleResetFilters}
          >
            Reset
          </button>
        </div>

        {directoryError ? <p className="nav-meta nav-warning">{directoryError}</p> : null}
      </div>

      {!loadingDirectory && !visiblePokemon.length ? (
        <p className="card nav-empty">No Pok\u00e9mon match the current filters.</p>
      ) : null}

      {visiblePokemon.map((pokemon) => {
        return (
          <button
            onClick={() => {
              setSelectedPokemon(pokemon.id)
              handleCloseMenu()
            }}
            key={pokemon.number}
            className={`nav-card ${pokemon.id === selectedPokemon ? 'nav-card-selected' : ''}`}
          >
            <p>{formatPokedexNumber(pokemon.number)}</p>
            <p>{pokemon.displayName}</p>
          </button>
        )
      })}

      {hasMorePokemon ? (
        <button
          type="button"
          className="button-card nav-load-more"
          onClick={() => {
            setVisibleCount((currentCount) => Math.min(currentCount + POKEMON_LIST_PAGE_SIZE, filteredPokemon.length))
          }}
        >
          Load More
        </button>
      ) : null}
    </nav>
  )
}
