import React from 'react'
import MovieCard from './components/MovieCard'

const movies = [
  {
    title: 'Inception',
    genre: 'Sci-Fi / Thriller',
    why: 'Mind-bending plot, layered storytelling and amazing Hans Zimmer score.'
  },
  {
    title: 'The Shawshank Redemption',
    genre: 'Drama',
    why: 'Powerful themes of hope and friendship with unforgettable performances.'
  },
  {
    title: 'Spirited Away',
    genre: 'Animation / Fantasy',
    why: 'Rich imagination, beautiful animation and a moving coming-of-age story.'
  },
  {
    title: 'The Grand Budapest Hotel',
    genre: 'Comedy / Drama',
    why: 'Wes Anderson’s style, witty script and meticulous production design.'
  }
]

export default function App() {
  return (
    <div className="container">
      <header className="header">
        <h1>My Favorite Movies</h1>
        <p className="tagline">Movies That Inspired Me</p>
      </header>

      <section className="intro">
        <p>I’ve loved movies since childhood. I enjoy films that combine strong storytelling with distinctive visual style. My favorites range across genres — sci-fi to animation to drama. Watching a great film always leaves me inspired.</p>
      </section>

      <section className="movies-list">
        {movies.map((m) => <MovieCard key={m.title} movie={m} />)}
      </section>

      <section className="preferences">
        <h2>Movie Preferences</h2>
        <ul>
          <li>Favorite genres: Sci-Fi, Drama, Animation</li>
          <li>Favorite director: Christopher Nolan (and Hayao Miyazaki)</li>
          <li>Watch frequency: Weekend binge-watcher</li>
        </ul>
      </section>
    </div>
  )
}
