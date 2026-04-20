export function formatCardNumber(value) {
  const digitsOnly = value.replace(/\D/g, '').slice(0, 16);
  return digitsOnly.replace(/(\d{4})(?=\d)/g, '$1 ');
}

export function formatExpiry(value) {
  const digitsOnly = value.replace(/\D/g, '').slice(0, 4);
  if (digitsOnly.length <= 2) {
    return digitsOnly;
  }

  return `${digitsOnly.slice(0, 2)}/${digitsOnly.slice(2)}`;
}

export function validatePaymentFields(values) {
  const errors = {
    cardName: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
  };

  const normalizedName = values.cardName.trim();
  if (!normalizedName) {
    errors.cardName = 'Cardholder name is required.';
  } else if (!/^[A-Za-z][A-Za-z\s'.-]{1,}$/.test(normalizedName)) {
    errors.cardName = 'Enter a valid cardholder name.';
  }

  const cardDigits = values.cardNumber.replace(/\D/g, '');
  if (cardDigits.length !== 16) {
    errors.cardNumber = 'Card number must be 16 digits.';
  }

  if (!/^\d{2}\/\d{2}$/.test(values.expiry)) {
    errors.expiry = 'Expiry must be in MM/YY format.';
  } else {
    const [monthText, yearText] = values.expiry.split('/');
    const month = Number(monthText);
    const year = Number(`20${yearText}`);
    const now = new Date();
    const currentMonth = now.getMonth() + 1;
    const currentYear = now.getFullYear();

    if (month < 1 || month > 12) {
      errors.expiry = 'Expiry month must be between 01 and 12.';
    } else if (year < currentYear || (year === currentYear && month < currentMonth)) {
      errors.expiry = 'Card expiry date is in the past.';
    }
  }

  if (!/^\d{3}$/.test(values.cvv)) {
    errors.cvv = 'CVV must be 3 digits.';
  }

  return errors;
}
