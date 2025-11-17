import React from 'react'

export default function MovieCard({ movie }) {
  return (
    <article className="movie-card">
      <h3>{movie.title}</h3>
      <p className="genre"><strong>Genre:</strong> {movie.genre}</p>
      <p className="why">{movie.why}</p>
    </article>
  )
}
