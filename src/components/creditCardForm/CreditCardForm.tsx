
import { useState } from 'react';
import { View, Text, TextInput } from 'react-native';
import { styles } from './CreditCardForm.style';
import { Props } from './props';
import { CreditCard } from '../creditCard/CreditCard';
import { getCardType, formatExpiryDate } from '../../utils/cardUtils';

const CreditCardForm = (props: Readonly<Props>) => {
  const [internalBackVisible, setInternalBackVisible] = useState(false);

  // Card flip control - use external prop if provided, otherwise use internal state
  const isBackVisible = props.isBackVisible !== undefined ? props.isBackVisible : internalBackVisible;
  
  const handleFlipCard = (isBack: boolean) => {
    if (props.onFlipCard) {
      props.onFlipCard(isBack);
    } else {
      setInternalBackVisible(isBack);
    }
  };

  // Formik values kullanılacak, local state yerine
  const cardNumber = props.values?.cardNumber || '';
  const cardHolderName = props.values?.cardHolderName || '';
  const expiry = props.values?.expiry || '';
  const cvc = props.values?.cvc || '';

  const handleCardNumberChange = (text: string) => {
    const cleaned = text.replace(/\D/g, '').slice(0, 16);
    props.handleChange?.('cardNumber')(cleaned);
  };

  const handleExpiryChange = (text: string) => {
    const currentValue = expiry;
    const isDeleting = text.length < currentValue.length;

    if (isDeleting && currentValue.endsWith('/')) {
      const withoutSlash = currentValue.slice(0, -1);
      props.handleChange?.('expiry')(withoutSlash);
      return;
    }

    const formatted = formatExpiryDate(text);
    props.handleChange?.('expiry')(formatted);
  };

  const handleCvcChange = (text: string) => {
    const cleaned = text.replace(/\D/g, '').slice(0, 3);
    props.handleChange?.('cvc')(cleaned);
  };

  return (
    <>
      <View style={{ marginVertical: 16, }}>
        <Text>{'CARD NUMBER'}</Text>
        <TextInput
          style={[
            styles.input,
            props.disabled ? styles.disabledInput : null,
            (props.errors?.cardNumber && props.touched?.cardNumber) ? styles.errorInput : null
          ]}
          placeholder="5555555555554444"
          textContentType="creditCardNumber"
          keyboardType="number-pad"
          autoComplete="cc-number"
          editable={!props.disabled}
          maxLength={16}
          value={cardNumber}
          onChangeText={handleCardNumberChange}
          onBlur={props.handleBlur?.('cardNumber')}
        />
        {props.errors?.cardNumber && props.touched?.cardNumber && (
          <Text style={styles.errorText}>{props.errors.cardNumber}</Text>
        )}

        <Text>{'CARDHOLDER NAME'}</Text>
        <TextInput
          style={[
            styles.input,
            props.disabled ? styles.disabledInput : null,
            (props.errors?.cardHolderName && props.touched?.cardHolderName) ? styles.errorInput : null
          ]}
          placeholder="John Doe"
          value={cardHolderName}
          editable={!props.disabled}
          onChangeText={props.handleChange?.('cardHolderName')}
          onBlur={props.handleBlur?.('cardHolderName')}
        />
        {props.errors?.cardHolderName && props.touched?.cardHolderName && (
          <Text style={styles.errorText}>{props.errors.cardHolderName}</Text>
        )}

        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <View style={{ flex: 1 }}>
            <Text>{'EXPIRY'}</Text>
            <TextInput
              style={[
                styles.inputMMYY,
                props.disabled ? styles.disabledInput : null,
                (props.errors?.expiry && props.touched?.expiry) ? styles.errorInput : null
              ]}
              editable={!props.disabled}
              placeholder="MM/YY"
              keyboardType="number-pad"
              value={expiry}
              maxLength={5}
              onChangeText={handleExpiryChange}
              onBlur={props.handleBlur?.('expiry')}
            />
            {props.errors?.expiry && props.touched?.expiry && (
              <Text style={styles.errorText}>{props.errors.expiry}</Text>
            )}
          </View>
          <View style={{ alignItems: "flex-end" }}>
            <Text style={{ textAlign: "right" }}>{'CVC'}</Text>
            <TextInput
              style={[
                styles.inputCVC,
                props.disabled ? styles.disabledInput : null,
                (props.errors?.cvc && props.touched?.cvc) ? styles.errorInput : null
              ]}
              editable={!props.disabled}
              placeholder="CVC"
              value={cvc}
              keyboardType="number-pad"
              maxLength={3}
              onFocus={() => handleFlipCard(true)}
              onBlur={() => {
                handleFlipCard(false);
                props.handleBlur?.('cvc');
              }}
              onChangeText={handleCvcChange}
            />
            {props.errors?.cvc && props.touched?.cvc && (
              <Text style={styles.errorText}>{props.errors.cvc}</Text>
            )}
          </View>
        </View>

        <CreditCard
          cardNumber={cardNumber}
          cardHolderName={cardHolderName}
          expiry={expiry}
          cvc={cvc}
          isBackVisible={isBackVisible}
          autoDetectCardType={true}
        />
      </View>
    </>
  );
};

export default CreditCardForm;
