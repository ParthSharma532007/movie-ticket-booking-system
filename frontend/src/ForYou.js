import React from 'react';

function ForYou({ movies, onSelectMovie }) {
  return (
    <>
      <section className="hero">
        <h1>Top movies and shows near you</h1>
        <p>Now Showing: pick a movie and choose your theater + timing.</p>
      </section>

      <section className="card-grid">
        {movies.map((movie) => (
          <article key={movie.id} className="activity-card" onClick={() => onSelectMovie(movie.id)}>
            <div
              className="card-image"
              style={{ backgroundImage: `url(${movie.image})` }}
              aria-label={movie.title}
            >
              <span className="tag">{movie.rating} | {movie.language}</span>
            </div>
            <div className="card-body">
              <h2>{movie.title}</h2>
              <p className="subtitle">{movie.duration}</p>
              <p className="meta">{movie.location}</p>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}

export default ForYou;
