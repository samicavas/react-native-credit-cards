import { CardType } from '../components/creditCard/props';

/**
 * Determines the card type based on card number
 * Detection order is important to avoid conflicts between card types
 */
export const getCardType = (cardNumber: string): CardType => {
  const sanitized = cardNumber.replace(/\s+/g, '');

  // Check more specific patterns first to avoid conflicts
  
  // Troy: starts with 9792 (Turkey specific)
  if (/^9792/.test(sanitized)) return 'troy';
  
  // Visa Electron: starts with 4026, 417500, 4405, 4508, 4844, 4913, 4917
  if (/^4026/.test(sanitized) || /^417500/.test(sanitized) || /^4405/.test(sanitized) ||
      /^4508/.test(sanitized) || /^4844/.test(sanitized) || /^491[37]/.test(sanitized)) return 'electron';
  
  // American Express: starts with 34 or 37
  if (/^3[47]/.test(sanitized)) return 'amex';
  
  // JCB: starts with 35 or 2131 or 1800
  if (/^35/.test(sanitized) || /^2131/.test(sanitized) || /^1800/.test(sanitized)) return 'jcb';
  
  // Diners Club: starts with 30[0-5], 36, 38
  if (/^30[0-5]/.test(sanitized) || /^3[68]/.test(sanitized)) return 'dinersclub';
  
  // Discover: starts with 6011, 622126-622925, 644-649, or 65
  if (/^6011/.test(sanitized) || /^62212[6-9]/.test(sanitized) || /^6221[3-9]/.test(sanitized) || 
      /^622[2-8]/.test(sanitized) || /^6229[01]/.test(sanitized) || /^62292[0-5]/.test(sanitized) ||
      /^64[4-9]/.test(sanitized) || /^65/.test(sanitized)) return 'discover';
  
  // UnionPay: starts with 62 (but not Discover ranges), 88
  if (/^88/.test(sanitized)) return 'unionpay';
  if (/^62/.test(sanitized)) {
    // Check if it's not in Discover ranges
    if (!/^62212[6-9]/.test(sanitized) && !/^6221[3-9]/.test(sanitized) && 
        !/^622[2-8]/.test(sanitized) && !/^6229[01]/.test(sanitized) && 
        !/^62292[0-5]/.test(sanitized)) {
      return 'unionpay';
    }
  }
  
  // RuPay: starts with 60, 6521, 6522
  if (/^60/.test(sanitized) || /^652[12]/.test(sanitized)) return 'rupay';
  
  // Maestro: starts with 50, 56-58, 6304, 6759, 6761, 6762, 6763
  if (/^50/.test(sanitized) || /^5[6-8]/.test(sanitized) ||
      /^6304/.test(sanitized) || /^675[9]/.test(sanitized) || /^676[1-3]/.test(sanitized)) return 'maestro';
  
  // Mastercard: starts with 5[1-5] or 2[2-7]
  if (/^5[1-5]/.test(sanitized) || /^2(2[2-9]|[3-6][0-9]|7[01]|720)/.test(sanitized)) return 'mastercard';
  
  // Visa: starts with 4 (check last to avoid conflict with Electron)
  if (/^4/.test(sanitized)) return 'visa';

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
