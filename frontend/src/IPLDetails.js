import React from 'react';

function IPLDetails({ match, onBack, onBookTickets }) {
  if (!match) {
    return (
      <section className="ipl-details-page">
        <button className="btn back" onClick={onBack}>← Back to IPL</button>
        <div className="ipl-details-empty">Match details not available.</div>
      </section>
    );
  }

  return (
    <section className="ipl-details-page">
      <button className="btn back" onClick={onBack}>← Back to IPL</button>

      <header className="ipl-details-header">
        <h1>{match.title}</h1>
        <p>
          <strong>{match.date}</strong> | {match.stadium}
        </p>
      </header>

      <section className="ipl-details-hero-grid">
        <img src={match.heroImage} alt={match.title} className="ipl-hero-image" />

        <div className="ipl-details-gallery">
          {match.stadiumImages.map((image, index) => (
            <img key={image} src={image} alt={`${match.stadium} view ${index + 1}`} />
          ))}
        </div>
      </section>

      <section className="ipl-details-content-grid">
        <article className="ipl-about-card">
          <h2>About</h2>
          <p>{match.about}</p>

          <h3>Highlights</h3>
          <ul>
            {match.highlights.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </article>

        <aside className="ipl-info-card">
          <h3>{match.stadium}</h3>
          <p>Gates open at 4:30 PM</p>
          <p>{match.priceText}</p>
          <button className="book-btn" onClick={onBookTickets}>Book Tickets</button>
        </aside>
      </section>
    </section>
  );
}

export default IPLDetails;
