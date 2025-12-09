import React, { useState, useMemo } from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './components/Home'
import MovieDescription from './components/MovieDescription'

const initialMovies = [
  {
    id: 1,
    title: 'The Matrix',
    description: 'A hacker discovers reality is a simulation.',
    posterURL: 'https://static.wikia.nocookie.net/matrix/images/6/6b/The_Matrix_film.jpg',
    rating: 5,
    trailerURL: 'https://www.youtube.com/embed/vKQi3bBA1y8'
  },
  {
    id: 2,
    title: 'Stranger Things',
    description: 'Kids face supernatural events in a small town.',
    posterURL: 'https://upload.wikimedia.org/wikipedia/en/f/f7/Stranger_Things_season_4.jpg',
    rating: 4,
    trailerURL: 'https://www.youtube.com/embed/b9EkMc79ZSU'
  },
  {
    id: 3,
    title: 'Inception',
    description: 'A thief who steals corporate secrets through the use of dream-sharing technology.',
    posterURL: 'https://upload.wikimedia.org/wikipedia/en/2/2e/Inception_%282010%29_theatrical_poster.jpg',
    rating: 5,
    trailerURL: 'https://www.youtube.com/embed/YoHD9XEInc0'
  },
  {
    id: 4,
    title: 'Interstellar',
    description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
    posterURL: 'https://upload.wikimedia.org/wikipedia/en/b/bc/Interstellar_film_poster.jpg',
    rating: 5,
    trailerURL: 'https://www.youtube.com/embed/zSWdZVtXT7E'
  },
  {
    id: 5,
    title: 'The Dark Knight',
    description: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham.',
    posterURL: 'https://upload.wikimedia.org/wikipedia/en/1/1c/The_Dark_Knight_%282008_film%29.jpg',
    rating: 5,
    trailerURL: 'https://www.youtube.com/embed/EXeTwQWrcwY'
  },
  {
    id: 6,
    title: 'Pulp Fiction',
    description: 'The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine.',
    posterURL: 'https://upload.wikimedia.org/wikipedia/en/3/3b/Pulp_Fiction_%281994%29_poster.jpg',
    rating: 4,
    trailerURL: 'https://www.youtube.com/embed/s7EdQ4FqbhY'
  },
  {
    id: 7,
    title: 'Fight Club',
    description: 'An insomniac office worker and a devil-may-care soap maker form an underground fight club.',
    posterURL: 'https://upload.wikimedia.org/wikipedia/en/f/fc/Fight_Club_poster.jpg',
    rating: 4,
    trailerURL: 'https://www.youtube.com/embed/qtRKdVHc-cE'
  },
  {
    id: 8,
    title: 'Forrest Gump',
    description: 'The presidencies of Kennedy and Johnson, the Vietnam War, the Watergate scandal and other historical events unfold.',
    posterURL: 'https://upload.wikimedia.org/wikipedia/en/6/67/Forrest_Gump_poster.jpg',
    rating: 5,
    trailerURL: 'https://www.youtube.com/embed/bLvqoHBptjg'
  },
  {
    id: 9,
    title: 'The Shawshank Redemption',
    description: 'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.',
    posterURL: 'https://upload.wikimedia.org/wikipedia/en/8/81/ShawshankRedemptionMoviePoster.jpg',
    rating: 5,
    trailerURL: 'https://www.youtube.com/embed/6hB3S9bIaco'
  },
  {
    id: 10,
    title: 'Breaking Bad',
    description: 'A high school chemistry teacher turned manufacturing drug dealer.',
    posterURL: 'https://upload.wikimedia.org/wikipedia/en/6/61/Breaking_Bad_title_card.png',
    rating: 5,
    trailerURL: 'https://www.youtube.com/embed/HhesaQXLuRY'
  }
]

export default function App() {
  const [movies, setMovies] = useState(initialMovies)
  const [titleFilter, setTitleFilter] = useState('')
  const [minRating, setMinRating] = useState(0)

  const addMovie = (movie) => {
    setMovies((prev) => [movie, ...prev])
  }

  const filtered = useMemo(() => {
    const t = titleFilter.trim().toLowerCase()
    return movies.filter((m) => {
      const matchesTitle = m.title.toLowerCase().includes(t)
      const matchesRating = m.rating >= Number(minRating)
      return matchesTitle && matchesRating
    })
  }, [movies, titleFilter, minRating])

  return (
    <div className="app">
      <Routes>
        <Route 
          path="/" 
          element={
            <Home 
              movies={filtered} 
              addMovie={addMovie}
              titleFilter={titleFilter}
              setTitleFilter={setTitleFilter}
              minRating={minRating}
              setMinRating={setMinRating}
            />
          } 
        />
        <Route 
          path="/movie/:id" 
          element={<MovieDescription movies={movies} />} 
        />
      </Routes>
    </div>
  )
}

