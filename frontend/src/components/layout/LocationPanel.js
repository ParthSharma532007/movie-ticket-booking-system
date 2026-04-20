import React from 'react';

function LocationPanel({
  selectedCity,
  onChangeCity,
  popularCities,
  allCities,
  onClose,
  onLocationError,
}) {
  const useCurrentLocation = () => {
    if (!navigator.geolocation) return;

    navigator.geolocation.getCurrentPosition(
      () => {
        onChangeCity('Gurugram');
        onClose();
      },
      () => {
        onLocationError('Unable to get current location');
      }
    );
  };

  return (
    <section className="location-panel">
      <h3>Select Location</h3>
      <input
        type="text"
        placeholder="Search city, area or locality"
        value={selectedCity}
        onChange={(e) => onChangeCity(e.target.value)}
      />
      <button className="current-location" onClick={useCurrentLocation}>
        <span>📍</span> Use Current Location
      </button>

      <h4>Popular Cities</h4>
      <div className="popular-grid">
        {popularCities.map((city) => (
          <button key={city} onClick={() => { onChangeCity(city); onClose(); }}>
            {city}
          </button>
        ))}
      </div>

      <h4>All Cities</h4>
      <div className="all-cities-grid">
        {allCities.map((city) => (
          <button key={city} onClick={() => { onChangeCity(city); onClose(); }}>
            {city}
          </button>
        ))}
      </div>
      <button className="close-panel" onClick={onClose}>Close</button>
    </section>
  );
}

export default LocationPanel;
