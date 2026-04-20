import React from 'react';

function TopNav({ view, selectedCity, onOpenLocation, onSetView, theme, onToggleTheme, authUser, onOpenAuth }) {
  const isIplView =
    view === 'ipl' || view === 'iplDetails' || view === 'iplSeats' || view === 'iplPayment';

  return (
    <nav className="top-nav">
      <div className="nav-left">
        <div className="brand">Movie Booking</div>
      </div>

      <div className="nav-center">
        <div className="city-selector" onClick={onOpenLocation}>
          <span className="location-icon">📍</span>
          <div>
            <div className="city-title">{selectedCity}</div>
            <div className="city-subtitle">Location</div>
          </div>
        </div>

        <div className="nav-links">
          <a href="#" className={view === 'home' ? 'active' : ''} onClick={(e) => { e.preventDefault(); onSetView('home'); }}>For you</a>
          <a href="#" className={view === 'dining' ? 'active' : ''} onClick={(e) => { e.preventDefault(); onSetView('dining'); }}>Dining</a>
          <a href="#" className={view === 'movies' ? 'active' : ''} onClick={(e) => { e.preventDefault(); onSetView('movies'); }}>Movies</a>
          <a href="#" className={isIplView ? 'active' : ''} onClick={(e) => { e.preventDefault(); onSetView('ipl'); }}>IPL</a>
        </div>
      </div>

      <div className="nav-right">
        <button className="theme-toggle" onClick={onToggleTheme} aria-label="Toggle color theme">
          {theme === 'dark' ? 'Light' : 'Dark'}
        </button>
        <button className="search-btn">🔍</button>
        <button
          className="profile-btn"
          aria-label={authUser ? `Open account menu for ${authUser.name}` : 'Open sign in'}
          onClick={onOpenAuth}
        >
          👤
        </button>
      </div>
    </nav>
  );
}

export default TopNav;
