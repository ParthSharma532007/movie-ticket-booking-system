import React from 'react';

function IPLBooking({ match, selectedSeats, onSelectSeat, onProceedToPayment, onBack }) {
  if (!match) {
    return (
      <section className="booking-panel">
        <h2>IPL Booking</h2>
        <p>Match details not available.</p>
        <button className="btn back" onClick={onBack}>← Back to IPL</button>
      </section>
    );
  }

  const seatRows = [];
  for (let index = 0; index < match.seatMap.length; index += 8) {
    seatRows.push(match.seatMap.slice(index, index + 8));
  }

  return (
    <section className="booking-panel ipl-booking-panel">
      <button className="btn back" onClick={onBack}>← Back to Match Details</button>

      <div className="show-summary">
        <h2>{match.title}</h2>
        <p>{match.stadium} · {match.date}</p>
        <p>{match.totalSeats - match.sold} seats remaining out of {match.totalSeats}</p>
      </div>

      <div className="ipl-seat-layout">
        <div className="ipl-pitch">PITCH / FIELD</div>

        <div className="ipl-seat-map">
          {seatRows.map((row, rowIndex) => (
            <div className="ipl-seat-row" key={`row-${rowIndex}`}>
              <span className="ipl-row-label">{String.fromCharCode(65 + rowIndex)}</span>

              <div
                className="ipl-row-seats"
                style={{
                  '--row-inset': `${seatRows.length > 1 ? ((seatRows.length - rowIndex - 1) / (seatRows.length - 1)) * 12 : 0}%`,
                  '--row-inset-mobile': `${seatRows.length > 1 ? ((seatRows.length - rowIndex - 1) / (seatRows.length - 1)) * 5 : 0}%`,
                }}
              >
                {row.slice(0, 4).map((seat) => {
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

                <span className="ipl-aisle" aria-hidden="true"></span>

                {row.slice(4).map((seat) => {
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
            </div>
          ))}
        </div>

        <div className="ipl-seat-legend">
          <span><i className="legend-dot available"></i> Available</span>
          <span><i className="legend-dot selected"></i> Selected</span>
          <span><i className="legend-dot booked"></i> Booked</span>
        </div>
      </div>

      <div className="booking-footer">
        <div>Selected seats: {selectedSeats.length}</div>
        <div>Total price: ₹{selectedSeats.length * match.basePrice}</div>
      </div>

      <button className="btn confirm" onClick={onProceedToPayment} disabled={!selectedSeats.length}>
        Proceed to Payment
      </button>
    </section>
  );
}

export default IPLBooking;
