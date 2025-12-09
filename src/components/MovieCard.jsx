import React from 'react'
import { Link } from 'react-router-dom'

export default function MovieCard({ movie }) {
  return (
    <article className="movie-card">
      <Link to={`/movie/${movie.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
        <img src={movie.posterURL} alt={movie.title} className="poster" />
        <div className="meta">
          <h3>{movie.title}</h3>
          <p className="desc">{movie.description}</p>
          <p className="rating">Rating: {movie.rating} / 5</p>
        </div>
      </Link>
    </article>
  )
}
