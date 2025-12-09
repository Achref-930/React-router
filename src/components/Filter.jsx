import React from 'react'

export default function Filter({ titleFilter, setTitleFilter, minRating, setMinRating }) {
  return (
    <div className="filter">
      <div className="filter-group">
        <label>Filter by Title:</label>
        <input
          type="text"
          placeholder="Search..."
          value={titleFilter}
          onChange={(e) => setTitleFilter(e.target.value)}
        />
      </div>
      
      <div className="filter-group">
        <label>Minimum Rating:</label>
        <select
          value={minRating}
          onChange={(e) => setMinRating(Number(e.target.value))}
        >
          <option value={0}>All</option>
          <option value={1}>1+</option>
          <option value={2}>2+</option>
          <option value={3}>3+</option>
          <option value={4}>4+</option>
          <option value={5}>5</option>
        </select>
      </div>
    </div>
  )
}
