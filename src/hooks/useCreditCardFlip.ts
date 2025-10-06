import { useState } from 'react';

/**
 * Hook for managing credit card flip state
 * Useful when creating custom forms with CreditCard component
 */
export const useCreditCardFlip = () => {
  const [isBackVisible, setIsBackVisible] = useState(false);

  const showBack = () => setIsBackVisible(true);
  const showFront = () => setIsBackVisible(false);
  const toggleCard = () => setIsBackVisible(prev => !prev);

  return {
    isBackVisible,
    showBack,
    showFront,
    toggleCard,
    setIsBackVisible,
  };
};
