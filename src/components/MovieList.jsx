import React from 'react'
import MovieCard from './MovieCard'

export default function MovieList({ movies }) {
  if (!movies.length) {
    return <p>No movies found.</p>
  }

  return (
    <div className="movie-list">
      {movies.map((movie, index) => (
        // Using index as key for simplicity since we don't have unique IDs
        <MovieCard key={index} movie={movie} />
      ))}
    </div>
  )
}
