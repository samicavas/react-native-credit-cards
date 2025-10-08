# React Native Credit Cards

<div align="center">
  <img src="https://img.shields.io/npm/v/react-native-credit-cards?style=for-the-badge&color=blue" alt="npm version" />
  <img src="https://img.shields.io/npm/dm/react-native-credit-cards?style=for-the-badge&color=green" alt="npm downloads" />
  <img src="https://img.shields.io/github/license/samicavas/react-native-credit-cards?style=for-the-badge&color=orange" alt="license" />
  <img src="https://img.shields.io/badge/TypeScript-Ready-blue?style=for-the-badge&logo=typescript" alt="TypeScript" />
</div>

<div align="center">
  <a href="https://buymeacoffee.com/furkansamia" target="_blank">
    <img src="https://img.shields.io/badge/Buy%20Me%20A%20Coffee-Support%20Development-FFDD00?style=for-the-badge&logo=buy-me-a-coffee&logoColor=black" alt="Buy Me A Coffee" />
  </a>
</div>

<br />

<div align="center">
  <h3>🎨 A beautiful and customizable credit card form component for React Native with card flip animation and validation support.</h3>
</div>

![Demo](https://private-user-images.githubusercontent.com/60556718/499036848-b4c3c1d3-029b-4852-aba2-992bc4b53323.gif?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3NTk5NTIwMTUsIm5iZiI6MTc1OTk1MTcxNSwicGF0aCI6Ii82MDU1NjcxOC80OTkwMzY4NDgtYjRjM2MxZDMtMDI5Yi00ODUyLWFiYTItOTkyYmM0YjUzMzIzLmdpZj9YLUFtei1BbGdvcml0aG09QVdTNC1ITUFDLVNIQTI1NiZYLUFtei1DcmVkZW50aWFsPUFLSUFWQ09EWUxTQTUzUFFLNFpBJTJGMjAyNTEwMDglMkZ1cy1lYXN0LTElMkZzMyUyRmF3czRfcmVxdWVzdCZYLUFtei1EYXRlPTIwMjUxMDA4VDE5MjgzNVomWC1BbXotRXhwaXJlcz0zMDAmWC1BbXotU2lnbmF0dXJlPWY4ODU3YWQzYTQ0OTYyNTkzMTI1Yzk5YjFmYWEzNjJmOGRjOGFlMjczYzdhZjZlNTYxNWY4NTcwNjEzYTYyMjMmWC1BbXotU2lnbmVkSGVhZGVycz1ob3N0In0.3uHds1xDWTSKk89eTzVVoS4kr4UYdGv8UOaWGq31cyY)

## Features

- 🎨 Beautiful credit card UI with flip animation
- 💳 Support for 11 major card types with logos (Visa, Mastercard, Amex, Discover, JCB, Diners Club, UnionPay, Maestro, RuPay, Troy, Electron)
- ✅ Built-in validation utilities
- 🔄 Real-time card type detection
- 🎬 Configurable flip animations (horizontal/vertical)
- 📱 Optimized for React Native & Expo
- 🎯 Full TypeScript support
- 🎭 Customizable themes and styling
- 🎪 Standalone card component (no form required)
- 🎛️ External flip control with hooks

## Installation

```bash
npm install react-native-credit-cards
```

### Dependencies

#### Required
```bash
npm install react-native-reanimated
```

#### Optional (for enhanced features)

**For React Native CLI projects:**
```bash
npm install react-native-linear-gradient react-native-flip-card
cd ios && pod install  # iOS only
```

**For Expo projects:**
```bash
npx expo install expo-linear-gradient
npm install react-native-flip-card
```

**Note:** The library works without optional dependencies but with reduced visual effects (fallback to simple animations).

## Usage

### Standalone Credit Card

```tsx
import React from 'react';
import { CreditCard } from 'react-native-credit-cards';

const App = () => {
  return (
    <CreditCard
      cardNumber="4111111111111111"
      cardHolderName="John Doe"
      expiry="12/25"
      cvc="123"
    />
  );
};
```

### Custom Theme

```tsx
import React from 'react';
import { CreditCard } from 'react-native-credit-cards';

const App = () => {
  return (
    <CreditCard
      cardNumber="5555555555554444"
      cardHolderName="Jane Smith"
      expiry="06/27"
      cvc="456"
      customTheme={{
        gradient: {
          start: '#FF6B6B',
          end: '#4ECDC4'
        },
        textColor: '#FFFFFF'
      }}
      labels={{
        cardholderName: 'CARD HOLDER',
        expiry: 'VALID THRU',
        cvc: 'CVV'
      }}
    />
  );
};
```

### Custom Themes by Card Type

You can override themes for specific card types:

```tsx
import React from 'react';
import { CreditCard } from 'react-native-credit-cards';

const App = () => {
  const customCardThemes = {
    visa: {
      gradient: { start: '#FF6B6B', end: '#FF8E8E' },
      textColor: '#FFFFFF'
    },
    mastercard: {
      gradient: { start: '#4ECDC4', end: '#44A08D' },
      textColor: '#FFFFFF'
    },
    amex: {
      gradient: { start: '#A8E6CF', end: '#88D8A3' },
      textColor: '#333333'
    }
  };

  return (
    <CreditCard
      cardNumber="4111111111111111"
      cardHolderName="John Doe"
      expiry="12/25"
      cvc="123"
      customCardThemes={customCardThemes}
      autoDetectCardType={true}
    />
  );
};
```

### Custom Placeholders

You can customize placeholder text for empty fields:

```tsx
import React from 'react';
import { CreditCard } from 'react-native-credit-cards';

const App = () => {
  return (
    <CreditCard
      cardNumber=""
      cardHolderName=""
      expiry=""
      cvc=""
      placeholders={{
        cardNumber: 'XXXX XXXX XXXX XXXX',
        cardHolderName: 'YOUR NAME HERE',
        expiry: 'MM/YY',
        cvc: 'XXX'
      }}
      labels={{
        cardholderName: 'CARDHOLDER',
        expiry: 'VALID THRU',
        cvc: 'CVV'
      }}
    />
  );
};
```

### Multi-language Support

```tsx
// Turkish example
<CreditCard
  placeholders={{
    cardHolderName: 'KART SAHİBİ ADI',
    expiry: 'AA/YY',
    cvc: 'CVV'
  }}
  labels={{
    cardholderName: 'KART SAHİBİ',
    expiry: 'SON KULLANMA',
    cvc: 'CVV'
  }}
/>

// French example
<CreditCard
  placeholders={{
    cardHolderName: 'NOM DU TITULAIRE',
    expiry: 'MM/AA',
    cvc: 'CVC'
  }}
  labels={{
    cardholderName: 'TITULAIRE DE LA CARTE',
    expiry: 'DATE D\'EXPIRATION',
    cvc: 'CVC'
  }}
/>
```

### Credit Card Form

```tsx
import React, { useState } from 'react';
import { CreditCardForm } from 'react-native-credit-cards';

const App = () => {
  const [values, setValues] = useState({
    cardNumber: '',
    cardHolderName: '',
    expiry: '',
    cvc: '',
  });

  const handleChange = (field: string) => (value: string) => {
    setValues(prev => ({ ...prev, [field]: value }));
  };

  return (
    <CreditCardForm
      values={values}
      handleChange={handleChange}
    />
  );
};
```

### Custom Form with Card Flip Control

```tsx
import React, { useState } from 'react';
import { View, TextInput } from 'react-native';
import { CreditCard, useCreditCardFlip } from 'react-native-credit-cards';

const CustomForm = () => {
  const [values, setValues] = useState({
    cardNumber: '',
    cardHolderName: '',
    expiry: '',
    cvc: '',
  });

  const { isBackVisible, showBack, showFront } = useCreditCardFlip();

  return (
    <View>
      <CreditCard
        cardNumber={values.cardNumber}
        cardHolderName={values.cardHolderName}
        expiry={values.expiry}
        cvc={values.cvc}
        isBackVisible={isBackVisible}
      />
      
      {/* Your custom form inputs */}
      <TextInput
        placeholder="CVC"
        onFocus={showBack}    // Show back when CVC focused
        onBlur={showFront}    // Show front when CVC loses focus
        onChangeText={(text) => setValues(prev => ({...prev, cvc: text}))}
      />
    </View>
  );
};
```

### Custom Flip Animations

You can customize flip animations with the `flipAnimation` prop:

```tsx
import React, { useState } from 'react';
import { CreditCard } from 'react-native-credit-cards';

const AnimatedCard = () => {
  const [isBackVisible, setIsBackVisible] = useState(false);

  return (
    <CreditCard
      cardNumber="4111111111111111"
      cardHolderName="John Doe"
      expiry="12/25"
      cvc="123"
      isBackVisible={isBackVisible}
      
      // Use custom flip animation (react-native-reanimated)
      useCustomFlipCard={true}
      flipAnimation={{
        duration: 600,          // Animation duration in ms
        friction: 8,            // Spring friction (higher = less bouncy)
        perspective: 1200,      // 3D perspective
        flipHorizontal: true,   // Horizontal flip
        flipVertical: false,    // Vertical flip
      }}
    />
  );
};
```

### Vertical Flip Animation

```tsx
<CreditCard
  cardNumber="5555555555554444"
  cardHolderName="Jane Smith"
  expiry="06/27"
  cvc="456"
  isBackVisible={isBackVisible}
  
  useCustomFlipCard={true}
  flipAnimation={{
    duration: 800,
    friction: 4,
    perspective: 1500,
    flipHorizontal: false,
    flipVertical: true,        // Vertical flip animation
  }}
/>
```

### With Formik

```tsx
import React from 'react';
import { Formik } from 'formik';
import { CreditCardForm } from 'react-native-credit-cards';

const PaymentForm = () => {
  return (
    <Formik
      initialValues={{
        cardNumber: '',
        cardHolderName: '',
        expiry: '',
        cvc: '',
      }}
      onSubmit={(values) => {
        console.log(values);
      }}
    >
      {({ values, errors, touched, handleChange, handleBlur }) => (
        <CreditCardForm
          values={values}
          errors={errors}
          touched={touched}
          handleChange={handleChange}
          handleBlur={handleBlur}
        />
      )}
    </Formik>
  );
};
```

## API Reference

### CreditCardForm Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `values` | `object` | `undefined` | Form values object |
| `errors` | `object` | `undefined` | Form errors object |
| `touched` | `object` | `undefined` | Form touched fields object |
| `handleChange` | `function` | `undefined` | Field change handler |
| `handleBlur` | `function` | `undefined` | Field blur handler |
| `disabled` | `boolean` | `false` | Disable all inputs |
| `isBackVisible` | `boolean` | `undefined` | Control card flip externally |
| `onFlipCard` | `function` | `undefined` | Callback when card should flip |

### CreditCard Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `cardNumber` | `string` | `''` | Card number to display |
| `cardHolderName` | `string` | `''` | Cardholder name to display |
| `expiry` | `string` | `''` | Expiry date (MM/YY) |
| `cvc` | `string` | `''` | CVC code |
| `isBackVisible` | `boolean` | `false` | Show back of card |
| `cardType` | `CardType` | `undefined` | Force specific card type |
| `autoDetectCardType` | `boolean` | `true` | Auto-detect card type from number |
| `customTheme` | `CustomCardTheme` | `undefined` | Custom colors for the card |
| `customCardThemes` | `Partial<Record<CardType, CustomCardTheme>>` | `undefined` | Custom themes for specific card types |
| `labels` | `CardLabels` | `undefined` | Custom labels for card fields |
| `placeholders` | `CardPlaceholders` | `undefined` | Custom placeholder text for empty fields |
| `useCustomFlipCard` | `boolean` | `false` | Use custom reanimated flip instead of react-native-flip-card |
| `flipAnimation` | `FlipAnimationConfig` | `undefined` | Flip animation configuration |

### FlipAnimationConfig

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `duration` | `number` | `300` | Animation duration in milliseconds |
| `friction` | `number` | `8` | Spring friction (higher = less bouncy) |
| `perspective` | `number` | `1000` | 3D perspective value |
| `flipHorizontal` | `boolean` | `true` | Enable horizontal flip |
| `flipVertical` | `boolean` | `false` | Enable vertical flip |

### CardLabels

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `cardholderName` | `string` | `'CARDHOLDER NAME'` | Label for cardholder name field |
| `expiry` | `string` | `'EXPIRY'` | Label for expiry date field |
| `cvc` | `string` | `'CVC'` | Label for CVC field |

### CardPlaceholders

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `cardNumber` | `string` | `'•••• •••• •••• ••••'` | Placeholder for empty card number |
| `cardHolderName` | `string` | `'CARDHOLDER NAME'` | Placeholder for empty cardholder name |
| `expiry` | `string` | `'MM/YY'` | Placeholder for empty expiry date |
| `cvc` | `string` | `'•••'` | Placeholder for empty CVC |

### Supported Card Types

- `visa` - Visa cards (starts with 4) ✅ *Logo included*
- `mastercard` - Mastercard (starts with 5[1-5] or 2221-2720) ✅ *Logo included*
- `amex` - American Express (starts with 34 or 37) ✅ *Logo included*
- `discover` - Discover (starts with 6011, 622126-622925, 644-649, 65) ✅ *Logo included*
- `jcb` - JCB (starts with 35, 2131, 1800) ✅ *Logo included*
- `dinersclub` - Diners Club (starts with 300-305, 36, 38) ✅ *Logo included*
- `unionpay` - UnionPay (starts with 62, 88) ✅ *Logo included*
- `maestro` - Maestro (starts with 50, 56-58, 6304, 6759, 6761-6763) ✅ *Logo included*
- `rupay` - RuPay (starts with 60, 6521, 6522) ✅ *Logo included*
- `troy` - Troy (starts with 9792) - Turkey specific ✅ *Logo included*
- `electron` - Visa Electron (starts with 4026, 417500, 4405, 4508, 4844, 4913, 4917) ✅ *Uses Visa logo*
- `unknown` - Default card type

**Note:** Cards without logos will display only the chip and card information.

## Hooks

### useCreditCardFlip

Hook for managing credit card flip state in custom forms.

```tsx
const { isBackVisible, showBack, showFront, toggleCard } = useCreditCardFlip();
```

**Returns:**
- `isBackVisible` - Current flip state
- `showBack()` - Show back of card
- `showFront()` - Show front of card  
- `toggleCard()` - Toggle between front/back
- `setIsBackVisible(boolean)` - Set flip state directly

## Utility Functions

The package also exports utility functions for validation and formatting:

```tsx
import {
  getCardType,
  formatCardNumber,
  formatExpiryDate,
  validateCardNumber,
  validateExpiryDate,
  validateCVC
} from 'react-native-credit-cards';

// Usage
const cardType = getCardType('4111111111111111'); // 'visa'
const formatted = formatCardNumber('4111111111111111'); // '4111 1111 1111 1111'
const isValid = validateCardNumber('4111111111111111'); // true
```

## Styling

The components use default styles but can be customized by modifying the style files or creating your own theme.

## Contributing

Contributions are welcome! Please read the contributing guidelines before submitting PRs.

## License

MIT © Sami Çavaş

## Support

If you like this project, please consider giving it a ⭐️ on GitHub!
