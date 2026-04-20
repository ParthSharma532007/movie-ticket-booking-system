import React, { useMemo } from 'react';

function Movies({
  view,
  selectedMovie,
  selectedTheater,
  selectedShowtime,
  selectedSeats,
  theatersWithTimes,
  selectedShow,
  onSelectTheater,
  onSelectShowtime,
  onSelectSeat,
  onProceedToPayment,
  onBackToCinema,
  onBackToHome,
}) {
  if (view === 'cinema' && selectedMovie) {
    return (
      <section className="booking-panel">
        <button className="btn back" onClick={onBackToHome}>← Back to Now Showing</button>
        <div className="show-summary">
          <h2>{selectedMovie.title}</h2>
          <p>{selectedMovie.rating} | {selectedMovie.language} | {selectedMovie.duration}</p>
        </div>

        {theatersWithTimes.map((c) => (
          <article key={c.theater} className="cinema-card">
            <h3>{c.theater}</h3>
            <p>{c.theater.includes('PVR') ? '1.6 km away' : '4.0 km away'} · Non-cancellable</p>
            <div className="showtimes-row">
              {c.timings.map((show) => (
                <button
                  key={`${c.theater}-${show.time}`}
                  className="time-chip"
                  onClick={() => onSelectShowtime(c.theater, show.time)}
                >
                  {show.time}
                </button>
              ))}
            </div>
          </article>
        ))}
      </section>
    );
  }

  if (view === 'seats' && selectedShow && selectedMovie) {
    return (
      <section className="booking-panel">
        <button className="btn back" onClick={onBackToCinema}>← Back to Cinemas</button>
        <div className="show-summary">
          <h2>{selectedMovie.title}</h2>
          <p>{selectedTheater} · {selectedShowtime}</p>
          <p>
            {selectedShow.totalSeats - selectedShow.sold} seats remaining out of {selectedShow.totalSeats}
          </p>
        </div>

        <div className="seat-map">
          {selectedShow.seatMap.map((seat) => {
            const isSelected = selectedSeats.includes(seat.seat);
            return (
              <button
                key={seat.seat}
                className={`seat ${seat.status} ${isSelected ? 'selected' : ''}`}
                onClick={() => onSelectSeat(seat.seat)}
                disabled={seat.status !== 'available'}
              >
                {seat.seat}
              </button>
            );
          })}
        </div>

        <div className="booking-footer">
          <div>Selected seats: {selectedSeats.length}</div>
          <div>Total price: ₹{selectedSeats.length * selectedMovie.basePrice}</div>
        </div>

        <button className="btn confirm" onClick={onProceedToPayment} disabled={selectedSeats.length === 0}>
          Proceed to Payment
        </button>
      </section>
    );
  }

  return null;
}

export default Movies;
