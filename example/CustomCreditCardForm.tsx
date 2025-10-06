import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { CreditCard, useCreditCardFlip, formatExpiryDate } from 'react-native-credit-cards';

const CustomCreditCardForm = () => {
  const [values, setValues] = useState({
    cardNumber: '',
    cardHolderName: '',
    expiry: '',
    cvc: '',
  });

  // Use the flip hook for card animation control
  const { isBackVisible, showBack, showFront } = useCreditCardFlip();

  const handleChange = (field: string) => (value: string) => {
    setValues(prev => ({ ...prev, [field]: value }));
  };

  const handleCardNumberChange = (text: string) => {
    const cleaned = text.replace(/\D/g, '').slice(0, 16);
    handleChange('cardNumber')(cleaned);
  };

  const handleExpiryChange = (text: string) => {
    const formatted = formatExpiryDate(text);
    handleChange('expiry')(formatted);
  };

  const handleCvcChange = (text: string) => {
    const cleaned = text.replace(/\D/g, '').slice(0, 3);
    handleChange('cvc')(cleaned);
  };

  return (
    <View style={styles.container}>
      {/* Credit Card Display */}
      <CreditCard
        cardNumber={values.cardNumber}
        cardHolderName={values.cardHolderName}
        expiry={values.expiry}
        cvc={values.cvc}
        isBackVisible={isBackVisible}
        autoDetectCardType={true}
        customTheme={{
          gradient: {
            start: '#667eea',
            end: '#764ba2'
          },
          textColor: '#FFFFFF'
        }}
        labels={{
          cardholderName: 'CARD HOLDER',
          expiry: 'VALID THRU',
          cvc: 'CVV'
        }}
      />

      {/* Custom Form */}
      <View style={styles.form}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Card Number</Text>
          <TextInput
            style={styles.input}
            placeholder="1234 5678 9012 3456"
            value={values.cardNumber}
            onChangeText={handleCardNumberChange}
            keyboardType="number-pad"
            maxLength={16}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Cardholder Name</Text>
          <TextInput
            style={styles.input}
            placeholder="John Doe"
            value={values.cardHolderName}
            onChangeText={handleChange('cardHolderName')}
            autoCapitalize="words"
          />
        </View>

        <View style={styles.row}>
          <View style={[styles.inputGroup, styles.flex1]}>
            <Text style={styles.label}>Expiry Date</Text>
            <TextInput
              style={styles.input}
              placeholder="MM/YY"
              value={values.expiry}
              onChangeText={handleExpiryChange}
              keyboardType="number-pad"
              maxLength={5}
            />
          </View>

          <View style={[styles.inputGroup, styles.flex1]}>
            <Text style={styles.label}>CVV</Text>
            <TextInput
              style={styles.input}
              placeholder="123"
              value={values.cvc}
              onChangeText={handleCvcChange}
              keyboardType="number-pad"
              maxLength={3}
              onFocus={showBack}  // Show back when CVC is focused
              onBlur={showFront}  // Show front when CVC loses focus
            />
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  form: {
    marginTop: 20,
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  row: {
    flexDirection: 'row',
    gap: 16,
  },
  flex1: {
    flex: 1,
  },
});

export default CustomCreditCardForm;
