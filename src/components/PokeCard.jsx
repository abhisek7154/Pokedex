import { useEffect, useState } from 'react'

import Modal from './Modal'
import TypeCard from './TypeCard'
import {
  formatPokemonName,
  getDefaultPokemonArtwork,
  getFullPokedexNumber,
  getPokedexNumber,
  POKEAPI_BASE_URL,
  POKEMON_DETAILS_CACHE_KEY,
  POKEMON_MOVES_CACHE_KEY,
  readJSONStorage,
  writeJSONStorage,
} from '../utils'

export default function PokeCard(props) {
  const { selectedPokemon } = props
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [skill, setSkill] = useState(null)
  const [loadingSkill, setLoadingSkill] = useState(false)

  const { moves = [], name = '', sprites = {}, stats = [], types = [] } = data ?? {}

  const imgList = Object.keys(sprites).filter((spriteKey) => {
    if (!sprites[spriteKey]) {
      return false
    }

    return !['other', 'versions'].includes(spriteKey)
  })

  const displayName = formatPokemonName(name)
  const defaultArtwork = getDefaultPokemonArtwork(data, selectedPokemon)

  useEffect(() => {
    setSkill(null)
  }, [selectedPokemon])

  useEffect(() => {
    const cachedPokemonData = readJSONStorage(POKEMON_DETAILS_CACHE_KEY, {})[selectedPokemon]

    if (cachedPokemonData) {
      setData(cachedPokemonData)
      setLoading(false)
      return
    }

    const abortController = new AbortController()
    let isMounted = true

    async function fetchPokemonData() {
      try {
        setLoading(true)

        const response = await fetch(
          `${POKEAPI_BASE_URL}pokemon/${getPokedexNumber(selectedPokemon)}`,
          { signal: abortController.signal },
        )

        if (!response.ok) {
          throw new Error('Unable to fetch pokemon data.')
        }

        const pokemonData = await response.json()

        if (!isMounted) {
          return
        }

        setData(pokemonData)

        const detailsCache = readJSONStorage(POKEMON_DETAILS_CACHE_KEY, {})
        detailsCache[selectedPokemon] = pokemonData
        writeJSONStorage(POKEMON_DETAILS_CACHE_KEY, detailsCache)
      } catch (error) {
        if (error.name === 'AbortError') {
          return
        }

        console.error(error)

        if (isMounted) {
          setData(null)
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    fetchPokemonData()

    return () => {
      isMounted = false
      abortController.abort()
    }
  }, [selectedPokemon])

  async function fetchMoveData(move, moveUrl) {
    if (loadingSkill || !moveUrl) {
      return
    }

    const moveCache = readJSONStorage(POKEMON_MOVES_CACHE_KEY, {})

    if (moveCache[move]) {
      setSkill(moveCache[move])
      return
    }

    try {
      setLoadingSkill(true)

      const response = await fetch(moveUrl)

      if (!response.ok) {
        throw new Error('Unable to fetch move data.')
      }

      const moveData = await response.json()
      const flavorTextEntries = moveData?.flavor_text_entries ?? []
      const preferredEntry = flavorTextEntries.find((entry) => {
        return entry.language.name === 'en' && entry.version_group.name === 'firered-leafgreen'
      })
      const fallbackEntry = flavorTextEntries.find((entry) => entry.language.name === 'en')
      const description = (preferredEntry?.flavor_text ?? fallbackEntry?.flavor_text ?? 'No description available.')
        .replace(/\f/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()

      const skillData = {
        description,
        name: move,
      }

      setSkill(skillData)
      moveCache[move] = skillData
      writeJSONStorage(POKEMON_MOVES_CACHE_KEY, moveCache)
    } catch (error) {
      console.error(error)
    } finally {
      setLoadingSkill(false)
    }
  }

  if (loading || !data) {
    return (
      <div className="poke-card">
        <h4>Loading...</h4>
      </div>
    )
  }

  return (
    <div className="poke-card">
      {skill ? (
        <Modal
          handleCloseModal={() => {
            setSkill(null)
          }}
        >
          <div>
            <h6>Name</h6>
            <h2 className="skill-name">{skill.name.replaceAll('-', ' ')}</h2>
          </div>
          <div>
            <h6>Description</h6>
            <p>{skill.description}</p>
          </div>
        </Modal>
      ) : null}

      <div>
        <h4>#{getFullPokedexNumber(selectedPokemon)}</h4>
        <h2>{displayName}</h2>
      </div>

      <div className="type-container">
        {types.map((typeObj, typeIndex) => {
          return <TypeCard key={typeIndex} type={typeObj?.type?.name} />
        })}
      </div>

      {defaultArtwork ? (
        <img className="default-img" src={defaultArtwork} alt={`${displayName}-large-img`} />
      ) : null}

      <div className="img-container">
        {imgList.map((spriteKey) => {
          return <img key={spriteKey} src={sprites[spriteKey]} alt={`${displayName}-img-${spriteKey}`} />
        })}
      </div>

      <h3>Stats</h3>
      <div className="stats-card">
        {stats.map((statObj, statIndex) => {
          const { stat, base_stat: baseStat } = statObj

          return (
            <div key={statIndex} className="stat-item">
              <p>{stat?.name.replaceAll('-', ' ')}</p>
              <h4>{baseStat}</h4>
            </div>
          )
        })}
      </div>

      <h3>Moves</h3>
      <div className="pokemon-move-grid">
        {moves.map((moveObj) => {
          return (
            <button
              className="button-card pokemon-move"
              key={moveObj.move.name}
              onClick={() => {
                fetchMoveData(moveObj?.move?.name, moveObj?.move?.url)
              }}
            >
              <p>{moveObj?.move?.name.replaceAll('-', ' ')}</p>
            </button>
          )
        })}
      </div>
    </div>
  )
}
