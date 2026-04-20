import React from 'react';
function IPL({ matches, onOpenMatchDetails }) {
  return (
    <section className="ipl-section">
      <div className="ipl-hero">
        <h1>IPL 2024 - Cricket's Biggest Festival</h1>
        <p>Get the best seats for live cricket action near you</p>
      </div>

      <section className="ipl-matches">
        <h2 className="section-title">Upcoming Matches<span className="underline"></span></h2>
        <div className="matches-grid">
          {matches.map((match) => (
            <div className="match-card" key={match.id}>
              <div className="match-teams">
                <div className="team">
                  <h4>{match.teams[0].name}</h4>
                  <span>{match.teams[0].shortName}</span>
                </div>
                <div className="vs">VS</div>
                <div className="team">
                  <h4>{match.teams[1].name}</h4>
                  <span>{match.teams[1].shortName}</span>
                </div>
              </div>
              <div className="match-details">
                <p>🗓️ {match.date}</p>
                <p>📍 {match.stadium}</p>
                <button className="book-btn" onClick={() => onOpenMatchDetails(match)}>
                  Book Tickets
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="ipl-offers">
        <h2 className="section-title">IPL Specials<span className="underline"></span></h2>
        <div className="offers-grid">
          <div className="offer-card">
            <h3>🎉 Grand Launch Offers</h3>
            <p>Get up to 30% off on early bird bookings</p>
          </div>
          <div className="offer-card">
            <h3>👥 Group Discounts</h3>
            <p>Book for 5+ friends and save more</p>
          </div>
          <div className="offer-card">
            <h3>⭐ VIP Experience</h3>
            <p>Premium seating with exclusive amenities</p>
          </div>
        </div>
      </section>
    </section>
  );
}

export default IPL;
