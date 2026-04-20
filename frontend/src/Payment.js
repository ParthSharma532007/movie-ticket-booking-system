import { useMemo, useState } from 'react';
import { formatCardNumber, formatExpiry, validatePaymentFields } from './paymentValidation';

function Payment({ selectedMovie, selectedTheater, selectedShowtime, selectedSeats, onBackToSeats, onDone, onConfirmPayment }) {
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [paid, setPaid] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentError, setPaymentError] = useState('');
  const [paidSeats, setPaidSeats] = useState([]);
  const [paidTotal, setPaidTotal] = useState(0);
  const [fieldErrors, setFieldErrors] = useState({
    cardName: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
  });

  const seatTotal = useMemo(() => {
    if (!selectedMovie) return 0;
    return selectedSeats.length * selectedMovie.basePrice;
  }, [selectedMovie, selectedSeats]);

  const convenienceFee = selectedSeats.length ? 30 : 0;
  const grandTotal = seatTotal + convenienceFee;

  const hasFieldErrors = Object.values(fieldErrors).some(Boolean);

  const validateSingleField = (fieldName, nextValues) => {
    const errors = validatePaymentFields(nextValues);
    setFieldErrors((prev) => ({
      ...prev,
      [fieldName]: errors[fieldName],
    }));
  };

  if (paid) {
    return (
      <section className="booking-panel payment-panel">
        <div className="payment-success">
          <h2>Payment Successful</h2>
          <p>{selectedMovie.title}</p>
          <p>{selectedTheater} · {selectedShowtime}</p>
          <p>Seats: {paidSeats.join(', ')}</p>
          <p>Total paid: ₹{paidTotal}</p>
          <button className="btn confirm" onClick={onDone}>Back to Home</button>
        </div>
      </section>
    );
  }

  if (isProcessing) {
    return (
      <section className="booking-panel payment-panel">
        <div className="payment-processing" role="status" aria-live="polite">
          <div className="payment-spinner" aria-hidden="true"></div>
          <h2>Payment is processing...</h2>
          <p>Please wait while we confirm your transaction.</p>
        </div>
      </section>
    );
  }

  if (!selectedMovie || selectedSeats.length === 0) {
    return (
      <section className="booking-panel payment-panel">
        <h2>Payment</h2>
        <p>Please select seats first.</p>
        <button className="btn back" onClick={onBackToSeats}>← Back to Seats</button>
      </section>
    );
  }

  const handlePay = async (event) => {
    event.preventDefault();

    if (isProcessing) {
      return;
    }

    const values = { cardName, cardNumber, expiry, cvv };
    const errors = validatePaymentFields(values);
    setFieldErrors(errors);

    if (Object.values(errors).some(Boolean)) {
      setPaymentError('Please correct highlighted fields.');
      return;
    }

    setPaymentError('');
    setPaidSeats([...selectedSeats]);
    setPaidTotal(grandTotal);
    setIsProcessing(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 5000));
      await onConfirmPayment();
      setPaid(true);
    } catch (error) {
      setPaymentError(error?.message || 'Payment failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <section className="booking-panel payment-panel">
      <button className="btn back" onClick={onBackToSeats}>← Back to Seats</button>

      <div className="show-summary">
        <h2>Payment</h2>
        <p>{selectedMovie.title}</p>
        <p>{selectedTheater} · {selectedShowtime}</p>
      </div>

      <div className="payment-layout">
        <form className="payment-form" onSubmit={handlePay}>
          <label>
            Cardholder Name
            <input
              value={cardName}
              onChange={(e) => {
                const nextValue = e.target.value;
                setCardName(nextValue);
                if (paymentError) {
                  setPaymentError('');
                }
                if (fieldErrors.cardName) {
                  validateSingleField('cardName', {
                    cardName: nextValue,
                    cardNumber,
                    expiry,
                    cvv,
                  });
                }
              }}
              onBlur={() =>
                validateSingleField('cardName', {
                  cardName,
                  cardNumber,
                  expiry,
                  cvv,
                })
              }
              className={fieldErrors.cardName ? 'input-error' : ''}
              placeholder="Name on card"
            />
            {fieldErrors.cardName && <span className="field-error">{fieldErrors.cardName}</span>}
          </label>
          <label>
            Card Number
            <input
              value={cardNumber}
              onChange={(e) => {
                const nextValue = formatCardNumber(e.target.value);
                setCardNumber(nextValue);
                if (paymentError) {
                  setPaymentError('');
                }
                if (fieldErrors.cardNumber) {
                  validateSingleField('cardNumber', {
                    cardName,
                    cardNumber: nextValue,
                    expiry,
                    cvv,
                  });
                }
              }}
              onBlur={() =>
                validateSingleField('cardNumber', {
                  cardName,
                  cardNumber,
                  expiry,
                  cvv,
                })
              }
              className={fieldErrors.cardNumber ? 'input-error' : ''}
              inputMode="numeric"
              autoComplete="cc-number"
              maxLength={19}
              placeholder="1234 5678 9012 3456"
            />
            {fieldErrors.cardNumber && <span className="field-error">{fieldErrors.cardNumber}</span>}
          </label>
          <div className="payment-row">
            <label>
              Expiry
              <input
                value={expiry}
                onChange={(e) => {
                  const nextValue = formatExpiry(e.target.value);
                  setExpiry(nextValue);
                  if (paymentError) {
                    setPaymentError('');
                  }
                  if (fieldErrors.expiry) {
                    validateSingleField('expiry', {
                      cardName,
                      cardNumber,
                      expiry: nextValue,
                      cvv,
                    });
                  }
                }}
                onBlur={() =>
                  validateSingleField('expiry', {
                    cardName,
                    cardNumber,
                    expiry,
                    cvv,
                  })
                }
                className={fieldErrors.expiry ? 'input-error' : ''}
                inputMode="numeric"
                autoComplete="cc-exp"
                maxLength={5}
                placeholder="MM/YY"
              />
              {fieldErrors.expiry && <span className="field-error">{fieldErrors.expiry}</span>}
            </label>
            <label>
              CVV
              <input
                value={cvv}
                onChange={(e) => {
                  const nextValue = e.target.value.replace(/\D/g, '').slice(0, 3);
                  setCvv(nextValue);
                  if (paymentError) {
                    setPaymentError('');
                  }
                  if (fieldErrors.cvv) {
                    validateSingleField('cvv', {
                      cardName,
                      cardNumber,
                      expiry,
                      cvv: nextValue,
                    });
                  }
                }}
                onBlur={() =>
                  validateSingleField('cvv', {
                    cardName,
                    cardNumber,
                    expiry,
                    cvv,
                  })
                }
                className={fieldErrors.cvv ? 'input-error' : ''}
                inputMode="numeric"
                autoComplete="cc-csc"
                maxLength={3}
                placeholder="123"
              />
              {fieldErrors.cvv && <span className="field-error">{fieldErrors.cvv}</span>}
            </label>
          </div>

          {paymentError && <p className="auth-error">{paymentError}</p>}

          <button className="btn confirm" type="submit" disabled={isProcessing || hasFieldErrors}>
            Pay ₹{grandTotal}
          </button>
        </form>

        <aside className="payment-summary">
          <h3>Booking Summary</h3>
          <p>Seats: {selectedSeats.join(', ')}</p>
          <p>Tickets ({selectedSeats.length}): ₹{seatTotal}</p>
          <p>Convenience fee: ₹{convenienceFee}</p>
          <hr />
          <p><strong>Total: ₹{grandTotal}</strong></p>
        </aside>
      </div>
    </section>
  );
}

export default Payment;