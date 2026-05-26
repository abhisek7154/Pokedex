export const POKEAPI_BASE_URL = 'https://pokeapi.co/api/v2/'
export const POKEMON_DIRECTORY_CACHE_KEY = 'pokedex-directory-v1'
export const POKEMON_DETAILS_CACHE_KEY = 'pokedex-details-v1'
export const POKEMON_MOVES_CACHE_KEY = 'pokedex-moves-v1'
export const POKEMON_DIRECTORY_REQUEST_LIMIT = 2000
export const POKEMON_LIST_PAGE_SIZE = 60

export const first151Pokemon = [
  'Bulbasaur', 'Ivysaur', 'Venusaur', 'Charmander', 'Charmeleon', 'Charizard', 'Squirtle', 'Wartortle', 'Blastoise',
  'Caterpie', 'Metapod', 'Butterfree', 'Weedle', 'Kakuna', 'Beedrill', 'Pidgey', 'Pidgeotto', 'Pidgeot',
  'Rattata', 'Raticate', 'Spearow', 'Fearow', 'Ekans', 'Arbok', 'Pikachu', 'Raichu', 'Sandshrew', 'Sandslash',
  'Nidoran \u2640', 'Nidorina', 'Nidoqueen', 'Nidoran \u2642', 'Nidorino', 'Nidoking', 'Clefairy', 'Clefable', 'Vulpix',
  'Ninetales', 'Jigglypuff', 'Wigglytuff', 'Zubat', 'Golbat', 'Oddish', 'Gloom', 'Vileplume', 'Paras', 'Parasect',
  'Venonat', 'Venomoth', 'Diglett', 'Dugtrio', 'Meowth', 'Persian', 'Psyduck', 'Golduck', 'Mankey', 'Primeape',
  'Growlithe', 'Arcanine', 'Poliwag', 'Poliwhirl', 'Poliwrath', 'Abra', 'Kadabra', 'Alakazam', 'Machop', 'Machoke',
  'Machamp', 'Bellsprout', 'Weepinbell', 'Victreebel', 'Tentacool', 'Tentacruel', 'Geodude', 'Graveler', 'Golem',
  'Ponyta', 'Rapidash', 'Slowpoke', 'Slowbro', 'Magnemite', 'Magneton', "Farfetch'd", 'Doduo', 'Dodrio',
  'Seel', 'Dewgong', 'Grimer', 'Muk', 'Shellder', 'Cloyster', 'Gastly', 'Haunter', 'Gengar', 'Onix', 'Drowzee',
  'Hypno', 'Krabby', 'Kingler', 'Voltorb', 'Electrode', 'Exeggcute', 'Exeggutor', 'Cubone', 'Marowak', 'Hitmonlee',
  'Hitmonchan', 'Lickitung', 'Koffing', 'Weezing', 'Rhyhorn', 'Rhydon', 'Chansey', 'Tangela', 'Kangaskhan',
  'Horsea', 'Seadra', 'Goldeen', 'Seaking', 'Staryu', 'Starmie', 'Mr. Mime', 'Scyther', 'Jynx', 'Electabuzz',
  'Magmar', 'Pinsir', 'Tauros', 'Magikarp', 'Gyarados', 'Lapras', 'Ditto', 'Eevee', 'Vaporeon', 'Jolteon',
  'Flareon', 'Porygon', 'Omanyte', 'Omastar', 'Kabuto', 'Kabutops', 'Aerodactyl', 'Snorlax', 'Articuno',
  'Zapdos', 'Moltres', 'Dratini', 'Dragonair', 'Dragonite', 'Mewtwo', 'Mew',
]

export const generationRanges = [
  { generation: 1, label: 'Generation 1', start: 1, end: 151 },
  { generation: 2, label: 'Generation 2', start: 152, end: 251 },
  { generation: 3, label: 'Generation 3', start: 252, end: 386 },
  { generation: 4, label: 'Generation 4', start: 387, end: 493 },
  { generation: 5, label: 'Generation 5', start: 494, end: 649 },
  { generation: 6, label: 'Generation 6', start: 650, end: 721 },
  { generation: 7, label: 'Generation 7', start: 722, end: 809 },
  { generation: 8, label: 'Generation 8', start: 810, end: 905 },
  { generation: 9, label: 'Generation 9', start: 906, end: 1025 },
]

const specialPokemonNames = {
  'farfetchd': "Farfetch'd",
  'ho-oh': 'Ho-Oh',
  'jangmo-o': 'Jangmo-o',
  'hakamo-o': 'Hakamo-o',
  'kommo-o': 'Kommo-o',
  'mime-jr': 'Mime Jr.',
  'mr-mime': 'Mr. Mime',
  'mr-rime': 'Mr. Rime',
  'nidoran-f': 'Nidoran \u2640',
  'nidoran-m': 'Nidoran \u2642',
  'porygon-z': 'Porygon-Z',
  'sirfetchd': "Sirfetch'd",
  'ting-lu': 'Ting-Lu',
  'type-null': 'Type: Null',
  'wo-chien': 'Wo-Chien',
  'chien-pao': 'Chien-Pao',
  'chi-yu': 'Chi-Yu',
}

export const pokemonTypeColors = {
  normal: {
    color: '#6C6C6C',
    background: '#A8A77A',
  },
  fire: {
    color: '#FFFFFF',
    background: '#EE8130',
  },
  water: {
    color: '#FFFFFF',
    background: '#6390F0',
  },
  electric: {
    color: '#000000',
    background: '#F7D02C',
  },
  grass: {
    color: '#FFFFFF',
    background: '#7AC74C',
  },
  ice: {
    color: '#000000',
    background: '#96D9D6',
  },
  fighting: {
    color: '#FFFFFF',
    background: '#C22E28',
  },
  poison: {
    color: '#FFFFFF',
    background: '#A33EA1',
  },
  ground: {
    color: '#FFFFFF',
    background: '#E2BF65',
  },
  flying: {
    color: '#000000',
    background: '#A98FF3',
  },
  psychic: {
    color: '#FFFFFF',
    background: '#F95587',
  },
  bug: {
    color: '#000000',
    background: '#A6B91A',
  },
  rock: {
    color: '#FFFFFF',
    background: '#B6A136',
  },
  ghost: {
    color: '#FFFFFF',
    background: '#735797',
  },
  dragon: {
    color: '#FFFFFF',
    background: '#6F35FC',
  },
  dark: {
    color: '#FFFFFF',
    background: '#705746',
  },
  steel: {
    color: '#000000',
    background: '#B7B7CE',
  },
  fairy: {
    color: '#000000',
    background: '#D685AD',
  },
}

export const pokemonTypeOptions = Object.keys(pokemonTypeColors)

function toTitleCase(value) {
  return value
    .split(/[\s-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join(' ')
}

export function readJSONStorage(key, fallbackValue) {
  if (typeof window === 'undefined') {
    return fallbackValue
  }

  try {
    const rawValue = window.localStorage.getItem(key)

    if (!rawValue) {
      return fallbackValue
    }

    return JSON.parse(rawValue)
  } catch (error) {
    console.error(`Unable to read cache for ${key}`, error)
    return fallbackValue
  }
}

export function writeJSONStorage(key, value) {
  if (typeof window === 'undefined') {
    return
  }

  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch (error) {
    console.error(`Unable to write cache for ${key}`, error)
  }
}

export function getPokedexNumber(index) {
  return index + 1
}

export function formatPokedexNumber(number) {
  return String(number).padStart(3, '0')
}

export function getFullPokedexNumber(index) {
  return formatPokedexNumber(getPokedexNumber(index))
}

export function getPokemonNumberFromUrl(url = '') {
  const numberMatch = url.match(/\/(\d+)\/?$/)
  return numberMatch ? Number(numberMatch[1]) : null
}

export function getGenerationByPokemonNumber(number) {
  const generation = generationRanges.find((range) => number >= range.start && number <= range.end)
  return generation?.generation ?? 0
}

export function getGenerationLabel(generationNumber) {
  return generationRanges.find((range) => range.generation === generationNumber)?.label ?? 'Unknown Generation'
}

export function formatFilterLabel(value) {
  return toTitleCase(String(value ?? ''))
}

export function formatPokemonName(name = '') {
  if (specialPokemonNames[name]) {
    return specialPokemonNames[name]
  }

  return name
    .split('-')
    .filter(Boolean)
    .map((part) => toTitleCase(part))
    .join(' ')
}

export function normalizePokemonText(value = '') {
  return String(value)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\u2640/g, 'f')
    .replace(/\u2642/g, 'm')
    .replace(/[^a-z0-9]/g, '')
}

export function getFallbackPokemonDirectory() {
  return first151Pokemon.map((displayName, index) => {
    const number = index + 1

    return {
      displayName,
      generation: getGenerationByPokemonNumber(number),
      id: index,
      name: normalizePokemonText(displayName),
      number,
      searchIndex: `${formatPokedexNumber(number)}${number}${normalizePokemonText(displayName)}`,
      types: [],
    }
  })
}

export function buildPokemonDirectory(speciesEntries, typeLookup = {}) {
  return speciesEntries
    .map(({ name, url }) => {
      const number = getPokemonNumberFromUrl(url)

      if (!number) {
        return null
      }

      const displayName = formatPokemonName(name)

      return {
        displayName,
        generation: getGenerationByPokemonNumber(number),
        id: number - 1,
        name,
        number,
        searchIndex: `${formatPokedexNumber(number)}${number}${normalizePokemonText(displayName)}${normalizePokemonText(name)}`,
        types: typeLookup[number] ?? [],
      }
    })
    .filter(Boolean)
    .sort((firstPokemon, secondPokemon) => firstPokemon.number - secondPokemon.number)
}

export function getDefaultPokemonArtwork(data, selectedPokemon) {
  if (selectedPokemon < 151) {
    return `/pokemon/${getFullPokedexNumber(selectedPokemon)}.png`
  }

  return (
    data?.sprites?.other?.['official-artwork']?.front_default ??
    data?.sprites?.other?.home?.front_default ??
    data?.sprites?.front_default ??
    ''
  )
}
