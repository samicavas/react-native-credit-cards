import { CardType, CustomCardTheme } from '../components/creditCard/props';

export interface CardTheme {
  gradient: {
    start: string;
    end: string;
  };
  textColor: string;
  name: string;
}

export const cardThemes: Record<CardType, CardTheme> = {
  unknown: {
    gradient: {
      start: '#8B8B8B',
      end: '#4A4A4A',
    },
    textColor: '#FFFFFF',
    name: 'Default'
  },
  visa: {
    gradient: {
      start: '#1A237E',
      end: '#3949AB',
    },
    textColor: '#FFFFFF',
    name: 'Visa'
  },
  mastercard: {
    gradient: {
      start: '#FF6B35',
      end: '#F7931E',
    },
    textColor: '#FFFFFF',
    name: 'Mastercard'
  },
  amex: {
    gradient: {
      start: '#006FCF',
      end: '#016FD0',
    },
    textColor: '#FFFFFF',
    name: 'American Express'
  },
  discover: {
    gradient: {
      start: '#FF6000',
      end: '#FF9500',
    },
    textColor: '#FFFFFF',
    name: 'Discover'
  },
  jcb: {
    gradient: {
      start: '#0E4C96',
      end: '#1976D2',
    },
    textColor: '#FFFFFF',
    name: 'JCB'
  },
  dinersclub: {
    gradient: {
      start: '#0072CE',
      end: '#004A8C',
    },
    textColor: '#FFFFFF',
    name: 'Diners Club'
  }
};

/**
 * Get theme for card type
 */
export const getCardTheme = (cardType: CardType): CardTheme => {
  return cardThemes[cardType];
};

/**
 * Get theme for card type with custom overrides
 */
export const getCardThemeWithCustom = (
  cardType: CardType, 
  customCardThemes?: Partial<Record<CardType, CustomCardTheme>>,
  singleCustomTheme?: CustomCardTheme
): CardTheme => {
  const defaultTheme = cardThemes[cardType];
  
  // First apply card-type specific custom theme
  const cardTypeCustomTheme = customCardThemes?.[cardType];
  
  // Then apply single custom theme (this takes precedence)
  const finalTheme: CardTheme = {
    ...defaultTheme,
    ...cardTypeCustomTheme,
    ...singleCustomTheme,
    gradient: {
      ...defaultTheme.gradient,
      ...cardTypeCustomTheme?.gradient,
      ...singleCustomTheme?.gradient,
    }
  };
  
  return finalTheme;
};
