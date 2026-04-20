import React from 'react';

function MovieDetails({ movie, onBack }) {
  if (!movie) {
    return null;
  }

  return (
    <section className="movie-details-page">
      <button type="button" className="btn back movie-details-back" onClick={onBack}>
        ← Back to Movies
      </button>

      <article className="movie-details-card">
        <div className="movie-details-poster">
          <img src={movie.image} alt={movie.title} />
        </div>

        <div className="movie-details-content">
          <p className="movie-details-eyebrow">Movie Details</p>
          <h1>{movie.title}</h1>

          <div className="movie-details-meta">
            <span>{movie.year}</span>
            <span>{movie.duration}</span>
            <span>{movie.language}</span>
            <span>{movie.genre}</span>
          </div>

          <div className="movie-details-rating-row">
            <div>
              <p>IMDb Rating</p>
              <strong>{movie.imdbRating}/10</strong>
            </div>
            <div>
              <p>Director</p>
              <strong>{movie.director}</strong>
            </div>
            <div>
              <p>Starring</p>
              <strong>{movie.starring}</strong>
            </div>
          </div>

          <p className="movie-details-description">{movie.description}</p>

          <div className="movie-details-info-grid">
            <div>
              <span>Language</span>
              <strong>{movie.language}</strong>
            </div>
            <div>
              <span>Rating</span>
              <strong>{movie.rating}</strong>
            </div>
            <div>
              <span>Available in</span>
              <strong>{movie.location}</strong>
            </div>
            <div>
              <span>Ticket price from</span>
              <strong>₹{movie.basePrice}</strong>
            </div>
          </div>

          <div className="movie-details-actions">
            <button type="button" className="btn auth-secondary" onClick={onBack}>
              Close
            </button>
          </div>
        </div>
      </article>
    </section>
  );
}

export default MovieDetails;