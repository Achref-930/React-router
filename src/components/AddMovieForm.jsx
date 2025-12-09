import React, { useState } from 'react'

export default function AddMovieForm({ onAdd }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [posterURL, setPosterURL] = useState('')
  const [rating, setRating] = useState(1)
  const [trailerURL, setTrailerURL] = useState('')

  const submit = (e) => {
    e.preventDefault()
    if (!title.trim()) return
    const movie = { 
      id: Date.now(), // Simple ID generation
      title: title.trim(), 
      description: description.trim(), 
      posterURL: posterURL.trim() || 'https://via.placeholder.com/200x300?text=No+Image', 
      rating: Number(rating),
      trailerURL: trailerURL.trim()
    }
    onAdd(movie)
    setTitle('')
    setDescription('')
    setPosterURL('')
    setRating(1)
    setTrailerURL('')
  }

  return (
    <form className="form" onSubmit={submit}>
      <label>
        Title
        <input value={title} onChange={(e) => setTitle(e.target.value)} required />
      </label>

      <label>
        Description
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} />
      </label>

      <label>
        Poster URL
        <input value={posterURL} onChange={(e) => setPosterURL(e.target.value)} placeholder="https://..." />
      </label>

      <label>
        Trailer Embed URL
        <input value={trailerURL} onChange={(e) => setTrailerURL(e.target.value)} placeholder="https://www.youtube.com/embed/..." />
      </label>

      <label>
        Rating
        <select value={rating} onChange={(e) => setRating(e.target.value)}>
          <option value={1}>1</option>
          <option value={2}>2</option>
          <option value={3}>3</option>
          <option value={4}>4</option>
          <option value={5}>5</option>
        </select>
      </label>

      <div>
        <button type="submit">Add</button>
      </div>
    </form>
  )
}
