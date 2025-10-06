import { CardType } from '../components/creditCard/props';

/**
 * Determines the card type based on card number
 */
export const getCardType = (cardNumber: string): CardType => {
  const sanitized = cardNumber.replace(/\s+/g, '');

  // Visa: starts with 4
  if (/^4[0-9]{0,}$/.test(sanitized)) return 'visa';
  
  // Mastercard: starts with 5[1-5] or 2[2-7]
  if (/^5[1-5]/.test(sanitized) || /^2(2[2-9]|[3-6][0-9]|7[01]|720)/.test(sanitized)) return 'mastercard';
  
  // American Express: starts with 34 or 37
  if (/^3[47]/.test(sanitized)) return 'amex';
  
  // Discover: starts with 6011, 622126-622925, 644-649, or 65
  if (/^6011/.test(sanitized) || /^62212[6-9]/.test(sanitized) || /^6221[3-9]/.test(sanitized) || 
      /^622[2-8]/.test(sanitized) || /^6229[01]/.test(sanitized) || /^62292[0-5]/.test(sanitized) ||
      /^64[4-9]/.test(sanitized) || /^65/.test(sanitized)) return 'discover';
  
  // JCB: starts with 35 or 2131 or 1800
  if (/^35/.test(sanitized) || /^2131/.test(sanitized) || /^1800/.test(sanitized)) return 'jcb';
  
  // Diners Club: starts with 30[0-5], 36, 38, or 54-55
  if (/^30[0-5]/.test(sanitized) || /^3[68]/.test(sanitized) || /^5[45]/.test(sanitized)) return 'dinersclub';

  return 'unknown';
};

/**
 * Formats card number with spaces for display
 */
export const formatCardNumber = (cardNumber: string): string => {
  const cleaned = cardNumber.replace(/\D/g, '');
  const formatted = cleaned.replace(/(.{4})/g, '$1 ').trim();
  return formatted;
};

/**
 * Formats expiry date input (MM/YY format)
 */
export const formatExpiryDate = (text: string): string => {
  const cleaned = text.replace(/\D/g, '');

  if (cleaned.length === 0) return '';

  if (cleaned.length === 1) {
    const firstDigit = parseInt(cleaned[0]);
    if (firstDigit > 1) {
      return `0${firstDigit}/`;
    }
    return cleaned;
  }

  if (cleaned.length === 2) {
    const month = cleaned;
    const monthInt = parseInt(month);

    if (monthInt > 12 || monthInt === 0) {
      const firstDigit = "12";
      const secondDigit = cleaned[1];
      return `${firstDigit}/${secondDigit}`;
    }

    return `${month}/`;
  }

  if (cleaned.length >= 3) {
    let month = cleaned.slice(0, 2);
    const year = cleaned.slice(2, 4);

    const monthInt = parseInt(month);

    if (monthInt > 12 || monthInt === 0) {
      month = `12`;
      const newYear = cleaned.slice(1, 3);
      return `${month}/${newYear}`;
    }

    return `${month}/${year}`;
  }

  return cleaned;
};

/**
 * Validates card number using Luhn algorithm
 */
export const validateCardNumber = (cardNumber: string): boolean => {
  const cleaned = cardNumber.replace(/\D/g, '');
  
  if (cleaned.length < 13 || cleaned.length > 19) {
    return false;
  }

  let sum = 0;
  let shouldDouble = false;

  for (let i = cleaned.length - 1; i >= 0; i--) {
    let digit = parseInt(cleaned.charAt(i));

    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) {
        digit -= 9;
      }
    }

    sum += digit;
    shouldDouble = !shouldDouble;
  }

  return sum % 10 === 0;
};

/**
 * Validates expiry date (MM/YY format)
 */
export const validateExpiryDate = (expiry: string): boolean => {
  if (!expiry || expiry.length !== 5) return false;
  
  const [month, year] = expiry.split('/');
  const monthNum = parseInt(month);
  const yearNum = parseInt(`20${year}`);
  
  if (monthNum < 1 || monthNum > 12) return false;
  
  const currentDate = new Date();
  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth() + 1;
  
  if (yearNum < currentYear) return false;
  if (yearNum === currentYear && monthNum < currentMonth) return false;
  
  return true;
};

/**
 * Validates CVC code
 */
export const validateCVC = (cvc: string): boolean => {
  return /^\d{3,4}$/.test(cvc);
};
