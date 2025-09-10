//1
const characters = [
  { name: 'Luke Skywalker', species: 'Human' },
  { name: 'Darth Vader', species: 'Human' },
  { name: 'Chewbacca', species: 'Wookiee' },
  { name: 'Leia Organa', species: 'Human' },
  { name: 'R2-D2', species: 'Droid' },
  { name: 'C-3PO', species: 'Droid' },
  { name: 'Obi-Wan Kenobi', species: 'Human' },
  { name: 'Yoda', species: 'Unknown' },
  { name: 'Han Solo', species: 'Human' }
]
function filtrarPorEspecie(listaPersonajes, especie) {
  const resultado = []
  for (let personaje of listaPersonajes) {
    if (personaje.species === especie) {
      resultado.push(personaje)
    }
  }
  return resultado
}
const humanCharacters = filtrarPorEspecie(characters, 'Human')
console.log(humanCharacters)

//2
const movies = [
  { title: 'The Matrix', releaseYear: 1999 },
  { title: 'Star Wars: Episode IV – A New Hope', releaseYear: 1977 },
  { title: 'Inception', releaseYear: 2010 },
  { title: 'Jurassic Park', releaseYear: 1993 },
  { title: 'The Shawshank Redemption', releaseYear: 1994 },
  { title: 'Pulp Fiction', releaseYear: 1994 },
  { title: 'Avatar', releaseYear: 2009 },
  { title: 'The Dark Knight', releaseYear: 2008 },
  { title: 'Fight Club', releaseYear: 1999 },
  { title: 'Forrest Gump', releaseYear: 1994 }
]
function contarPeliculasPorAnio(listaPeliculas, anioReferencia) {
  let antes = 0
  let despues = 0
  for (let pelicula of listaPeliculas) {
    if (pelicula.releaseYear < anioReferencia) {
      antes++
    } else {
      despues++
    }
  }
  console.log(`Películas antes de ${anioReferencia}: ${antes}`)
  console.log(`Películas desde ${anioReferencia} en adelante: ${despues}`)
}
contarPeliculasPorAnio(movies, 2000)

//3
const songs = [
  { title: 'Bohemian Rhapsody', genre: 'Rock', duration: 5.55 },
  { title: 'Stairway to Heaven', genre: 'Rock', duration: 7.58 },
  { title: 'Billie Jean', genre: 'Pop', duration: 4.54 },
  { title: 'Hotel California', genre: 'Rock', duration: 6.31 },
  { title: 'Sweet Child o Mine', genre: 'Rock', duration: 5.56 },
  { title: 'Smells Like Teen Spirit', genre: 'Rock', duration: 5.01 },
  { title: 'Comfortably Numb', genre: 'Rock', duration: 6.23 },
  { title: 'Wish You Were Here', genre: 'Rock', duration: 5.34 },
  { title: 'Black Dog', genre: 'Rock', duration: 4.54 },
  { title: 'Thunderstruck', genre: 'Rock', duration: 4.52 },
  { title: 'Crazy Love', genre: 'Pop', duration: 3.52 }
]
function filtrarCanciones(listaCanciones, genero, duracionMinima) {
  const resultado = []
  for (let cancion of listaCanciones) {
    if (cancion.genre === genero && cancion.duration > duracionMinima) {
      resultado.push(cancion)
    }
  }
  return resultado
}
const rockPlaylist = filtrarCanciones(songs, 'Rock', 5)
console.log(rockPlaylist)

//4
const cartoons = [
  { name: 'Mickey Mouse', debut: 1928 },
  { name: 'Bugs Bunny', debut: 1938 },
  { name: 'SpongeBob SquarePants', debut: 1999 },
  { name: 'Tom and Jerry', debut: 1940 },
  { name: 'Scooby-Doo', debut: 1969 },
  { name: 'The Flintstones', debut: 1960 },
  { name: 'Batman: The Animated Series', debut: 1992 },
  { name: 'The Simpsons', debut: 1989 },
  { name: 'Pokémon', debut: 1997 },
  { name: "Dexter's Laboratory", debut: 1996 }
]
function encontrarSerieMasAntigua(listaSeries) {
  let masAntigua = listaSeries[0]
  for (let serie of listaSeries) {
    if (serie.debut < masAntigua.debut) {
      masAntigua = serie
    }
  }
  return masAntigua.name
}
const serieMasAntigua = encontrarSerieMasAntigua(cartoons)
console.log(serieMasAntigua)

//5
const albums = [
  { title: 'Led Zeppelin IV', genre: 'Rock', duration: 42.19 },
  { title: 'The Dark Side of the Moon', genre: 'Rock', duration: 42.49 },
  { title: 'Back in Black', genre: 'Rock', duration: 42.11 },
  { title: 'Hotel California', genre: 'Rock', duration: 43.08 },
  { title: 'Abbey Road', genre: 'Rock', duration: 47.23 },
  { title: 'Thriller', genre: 'Pop', duration: 42.19 },
  { title: 'A Night at the Opera', genre: 'Rock', duration: 43.08 },
  { title: 'The Wall', genre: 'Rock', duration: 81.0 },
  { title: 'Born to Run', genre: 'Rock', duration: 39.26 },
  { title: 'The Joshua Tree', genre: 'Rock', duration: 50.11 }
]
function sumarDuracionPorGenero(listaAlbums, genero) {
  let total = 0
  for (let album of listaAlbums) {
    if (album.genre === genero) {
      total += album.duration
    }
  }
  return total
}
const totalRock = sumarDuracionPorGenero(albums, 'Rock')
console.log(
  `Duración total de álbumes de Rock: ${totalRock.toFixed(2)} minutos`
)

//6
const starWarsMovies = [
  { title: 'A New Hope', releaseYear: 1977 },
  { title: 'The Empire Strikes Back', releaseYear: 1980 },
  { title: 'Return of the Jedi', releaseYear: 1983 },
  { title: 'The Phantom Menace', releaseYear: 1999 },
  { title: 'Attack of the Clones', releaseYear: 2002 },
  { title: 'Revenge of the Sith', releaseYear: 2005 },
  { title: 'The Force Awakens', releaseYear: 2015 },
  { title: 'The Last Jedi', releaseYear: 2017 },
  { title: 'The Rise of Skywalker', releaseYear: 2019 },
  { title: 'Rogue One', releaseYear: 2016 },
  { title: 'Solo', releaseYear: 2018 }
]
function agruparPorDecada(listaPeliculas) {
  const agrupadas = {}
  for (let pelicula of listaPeliculas) {
    const decada = Math.floor(pelicula.releaseYear / 10) * 10 + 's'
    if (!agrupadas[decada]) {
      agrupadas[decada] = []
    }
    agrupadas[decada].push(pelicula)
  }
  return agrupadas
}
const peliculasPorDecada = agruparPorDecada(starWarsMovies)
console.log(peliculasPorDecada)

//7
const tracks = [
  { title: 'Enter Sandman', genre: 'Metal' },
  { title: 'Back in Black', genre: 'Rock' },
  { title: 'Bohemian Rhapsody', genre: 'Rock' },
  { title: 'Blinding Lights', genre: 'Pop' },
  { title: 'Old Town Road', genre: 'Country' },
  { title: 'Smells Like Teen Spirit', genre: 'Grunge' },
  { title: 'Bad Guy', genre: 'Pop' },
  { title: 'Thunderstruck', genre: 'Rock' },
  { title: 'Hotel California', genre: 'Rock' },
  { title: 'Stairway to Heaven', genre: 'Rock' }
]
function agruparPorGenero(listaCanciones) {
  const agrupadas = {}
  for (let cancion of listaCanciones) {
    const genero = cancion.genre
    if (!agrupadas[genero]) {
      agrupadas[genero] = []
    }
    agrupadas[genero].push(cancion)
  }
  return agrupadas
}
const cancionesPorGenero = agruparPorGenero(tracks)
console.log(cancionesPorGenero)

//8
const artists = [
  { name: 'Kurt Cobain', influences: ['The Beatles', 'Pixies', 'Lead Belly'] },
  {
    name: 'David Bowie',
    influences: ['Little Richard', 'Chuck Berry', 'The Velvet Underground']
  },
  {
    name: 'Eddie Vedder',
    influences: ['The Who', 'Neil Young', 'Jim Morrison']
  },
  {
    name: 'Freddie Mercury',
    influences: ['Liza Minnelli', 'Jimi Hendrix', 'Aretha Franklin']
  },
  {
    name: 'John Lennon',
    influences: ['Elvis Presley', 'Chuck Berry', 'Buddy Holly']
  }
]
function listarInfluencias(listaArtistas) {
  for (let artista of listaArtistas) {
    for (let influencia of artista.influences) {
      console.log(`${artista.name} fue influenciado por ${influencia}`)
    }
  }
}
listarInfluencias(artists)

//9
const xMen = [
  { name: 'Wolverine', year: 1974 },
  { name: 'Cyclops', year: 1963 },
  { name: 'Storm', year: 1975 },
  { name: 'Phoenix', year: 1963 },
  { name: 'Beast', year: 1963 },
  { name: 'Gambit', year: 1990 },
  { name: 'Nightcrawler', year: 1975 },
  { name: 'Magneto', year: 1963 },
  { name: 'Professor X', year: 1963 },
  { name: 'Mystique', year: 1978 }
]
function findOldestXMen(lista) {
  if (lista.length === 0) return null
  let masAntiguo = lista[0]
  for (let miembro of lista) {
    if (miembro.year < masAntiguo.year) {
      masAntiguo = miembro
    }
  }
  return masAntiguo
}
const oldest = findOldestXMen(xMen)
console.log(oldest)

//10
const capitals = {
  Spain: 'Madrid',
  France: 'Paris',
  Italy: 'Rome',
  Germany: 'Berlin',
  Portugal: 'Lisbon',
  Poland: 'Warsaw',
  Greece: 'Athens',
  Austria: 'Vienna',
  Hungary: 'Budapest',
  Ireland: 'Dublin'
}
function getCapital(country) {
  const formattedCountry = country.trim()

  if (capitals[formattedCountry]) {
    return capitals[formattedCountry]
  } else {
    return `No tengo registrada la capital de "${formattedCountry}".`
  }
}
console.log(getCapital('Spain'))
console.log(getCapital('Portugal'))
console.log(getCapital('Brazil'))

//11
const movies = [
  { title: 'Inception', duration: 148 },
  { title: 'The Dark Knight', duration: 152 },
  { title: 'Interstellar', duration: 169 },
  { title: 'Dunkirk', duration: 106 },
  { title: 'The Prestige', duration: 130 },
  { title: 'Memento', duration: 113 },
  { title: 'Batman Begins', duration: 140 },
  { title: 'The Dark Knight Rises', duration: 164 },
  { title: 'Tenet', duration: 150 },
  { title: 'Insomnia', duration: 118 }
]
function averageMovieDuration(listaPeliculas) {
  if (listaPeliculas.length === 0) return 0
  let totalDuracion = 0
  for (let pelicula of listaPeliculas) {
    totalDuracion += pelicula.duration
  }
  return totalDuracion / listaPeliculas.length
}
const promedio = averageMovieDuration(movies)
console.log(`Promedio de duración: ${promedio.toFixed(2)} minutos`)

//12
const mutants = [
  { name: 'Wolverine', power: 'regeneration' },
  { name: 'Magneto', power: 'magnetism' },
  { name: 'Professor X', power: 'telepathy' },
  { name: 'Jean Grey', power: 'telekinesis' },
  { name: 'Rogue', power: 'power absorption' },
  { name: 'Storm', power: 'weather manipulation' },
  { name: 'Mystique', power: 'shape-shifting' },
  { name: 'Beast', power: 'superhuman strength' },
  { name: 'Colossus', power: 'steel skin' },
  { name: 'Nightcrawler', power: 'teleportation' }
]
function findMutantByPower(listaMutantes, poderBuscado) {
  const poderNormalizado = poderBuscado.trim().toLowerCase()
  const encontrados = []
  for (let mutante of listaMutantes) {
    if (mutante.power.toLowerCase() === poderNormalizado) {
      encontrados.push(mutante.name)
    }
  }
  if (encontrados.length > 0) {
    return `Mutantes con el poder "${poderBuscado}": ${encontrados.join(', ')}`
  } else {
    return `No se encontró ningún mutante con el poder "${poderBuscado}".`
  }
}
console.log(findMutantByPower(mutants, 'telepathy'))
console.log(findMutantByPower(mutants, 'flight'))

//13
const actors = [
  { name: 'Leonardo DiCaprio', born: 1974 },
  { name: 'Tom Hanks', born: 1956 },
  { name: 'Meryl Streep', born: 1949 },
  { name: 'Brad Pitt', born: 1963 },
  { name: 'Johnny Depp', born: 1963 },
  { name: 'Scarlett Johansson', born: 1984 },
  { name: 'Jennifer Lawrence', born: 1990 },
  { name: 'Denzel Washington', born: 1954 },
  { name: 'Morgan Freeman', born: 1937 },
  { name: 'Cate Blanchett', born: 1969 }
]
function calculateActorsAges(listaActores) {
  const currentYear = new Date().getFullYear()
  const resultado = []
  for (let actor of listaActores) {
    const edad = currentYear - actor.born
    resultado.push({ name: actor.name, age: edad })
  }
  return resultado
}
console.log(calculateActorsAges(actors))
