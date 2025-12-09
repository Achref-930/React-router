import React from 'react'
import { useParams, Link } from 'react-router-dom'

export default function MovieDescription({ movies }) {
  const { id } = useParams()
  const movie = movies.find((m) => m.id === Number(id))

  if (!movie) {
    return (
      <div className="container">
        <h2>Movie not found</h2>
        <Link to="/">Back to Home</Link>
      </div>
    )
  }

  return (
    <div className="container movie-description">
      <Link to="/" className="back-link">← Back to Home</Link>
      
      <article className="description-card">
        <h1>{movie.title}</h1>
        <p>{movie.description}</p>
        
        <div className="trailer">
          <h3>Trailer</h3>
          {movie.trailerURL ? (
            <iframe 
              width="560" 
              height="315" 
              src={movie.trailerURL} 
              title="YouTube video player" 
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
            ></iframe>
          ) : (
            <p>No trailer available</p>
          )}
        </div>
      </article>
    </div>
  )
}
