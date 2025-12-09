import React from 'react'
import MovieList from './MovieList'
import Filter from './Filter'
import AddMovieForm from './AddMovieForm'

export default function Home({ 
  movies, 
  addMovie, 
  titleFilter, 
  setTitleFilter, 
  minRating, 
  setMinRating 
}) {
  return (
    <div className="home">
      <header className="header">
        <h1>My Movies & Shows</h1>
      </header>

      <main className="container">
        <section className="controls">
          <Filter
            titleFilter={titleFilter}
            setTitleFilter={setTitleFilter}
            minRating={minRating}
            setMinRating={setMinRating}
          />

          <div className="add-movie">
            <h2>Add a Movie / Show</h2>
            <AddMovieForm onAdd={addMovie} />
          </div>
        </section>

        <section className="list">
          <MovieList movies={movies} />
        </section>
      </main>
    </div>
  )
}
