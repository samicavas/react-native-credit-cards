export type CardType = 'visa' | 'mastercard' | 'amex' | 'discover' | 'jcb' | 'dinersclub' | 'unionpay' | 'maestro' | 'rupay' | 'troy' | 'electron' | 'unknown';

export interface CustomCardTheme {
  gradient?: {
    start: string;
    end: string;
  };
  textColor?: string;
}

export interface CardLabels {
  cardholderName?: string;
  expiry?: string;
  cvc?: string;
}

export interface CardPlaceholders {
  cardNumber?: string;
  cardHolderName?: string;
  expiry?: string;
  cvc?: string;
}

export interface FlipAnimationConfig {
  duration?: number;
  friction?: number;
  perspective?: number;
  flipHorizontal?: boolean;
  flipVertical?: boolean;
  useNativeFlip?: boolean; // Use react-native-flip-card or custom animation
}

export type Props = Readonly<{
  // Card data
  cardNumber?: string;
  cardHolderName?: string;
  expiry?: string;
  cvc?: string;

  // Display options
  isBackVisible?: boolean;
  cardType?: CardType;

  // Customization
  customTheme?: CustomCardTheme;
  customCardThemes?: Partial<Record<CardType, CustomCardTheme>>;
  labels?: CardLabels;
  placeholders?: CardPlaceholders;

  // Animation configuration  
  flipAnimation?: FlipAnimationConfig;
  useCustomFlipCard?: boolean;

  // Auto-detect card type from number
  autoDetectCardType?: boolean;
}>;