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
      start: '#6f109b',
      end: '#000000',
    },
    textColor: '#FFFFFF',
    name: 'Visa'
  },
  mastercard: {
    gradient: {
      start: '#000000',
      end: '#6a6e72',
    },
    textColor: '#FFFFFF',
    name: 'Mastercard'
  },
  amex: {
    gradient: {
      start: '#808080',
      end: '#d3d1d1',
    },
    textColor: '#000000',
    name: 'American Express'
  },
  discover: {
    gradient: {
      start: '#7be6ff',
      end: '#d9a7ea',
    },
    textColor: '#22276b',
    name: 'Discover'
  },
  jcb: {
    gradient: {
      start: '#0e295e',
      end: '#134bbc',
    },
    textColor: '#FFFFFF',
    name: 'JCB'
  },
  dinersclub: {
    gradient: {
      start: '#513b2d',
      end: '#ceb7aa',
    },
    textColor: '#FFFFFF',
    name: 'Diners Club'
  },
  unionpay: {
    gradient: {
      start: '#d6c25c',
      end: '#f7e89f',
    },
    textColor: '#a53f20',
    name: 'UnionPay'
  },
  maestro: {
    gradient: {
      start: '#155b2a',
      end: '#4aa361',
    },
    textColor: '#FFFFFF',
    name: 'Maestro'
  },
  electron: {
    gradient: {
      start: '#0e6689',
      end: '#10b259',
    },
    textColor: '#FFFFFF',
    name: 'Electron'
  },
  rupay: {
    gradient: {
      start: '#04273d',
      end: '#409de2',
    },
    textColor: '#FFFFFF',
    name: 'Rupay'
  },
  troy: {
    gradient: {
      start: '#13878c',
      end: '#75c1cd',
    },
    textColor: '#2e3192',
    name: 'Troy'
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
