// Main exports for the library
export { default as CreditCardForm } from './components/creditCardForm/CreditCardForm';
export { CreditCard } from './components/creditCard/CreditCard';

// Common components (internal use)
export { FlipCard } from './components/common/FlipCard';
export { CustomFlipCard } from './components/common/CustomFlipCard';
export { AnimatedLinearGradient } from './components/common/AnimatedLinearGradient';

// Type exports
export type { Props as CreditCardFormProps } from './components/creditCardForm/props';
// Types
export type { Props as CreditCardProps, CardType, CustomCardTheme, CardLabels, CardPlaceholders, FlipAnimationConfig } from './components/creditCard/props';

// Utility functions
export {
  formatCardNumber,
  formatExpiryDate,
  getCardType,
  validateCardNumber,
  validateExpiryDate,
  validateCVC
} from './utils/cardUtils';

// Theme utilities
export { cardThemes, getCardTheme, getCardThemeWithCustom } from './utils/cardThemes';
export type { CardTheme } from './utils/cardThemes';

// Hooks
export { useCreditCardFlip } from './hooks/useCreditCardFlip';
