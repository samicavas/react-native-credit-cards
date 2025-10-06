import React, { useState } from 'react';
import { View, Button, Alert, StyleSheet, ScrollView } from 'react-native';
import { CreditCard, CreditCardForm, validateCardNumber, validateExpiryDate, validateCVC } from 'react-native-credit-cards';

const ExampleApp = () => {
  const [values, setValues] = useState({
    cardNumber: '',
    cardHolderName: '',
    expiry: '',
    cvc: '',
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const handleChange = (field: string) => (value: string) => {
    setValues(prev => ({ ...prev, [field]: value }));
    
    // Clear error when user starts typing
    if (errors[field as keyof typeof errors]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleBlur = (field: string) => () => {
    setTouched(prev => ({ ...prev, [field]: true }));
    
    // Validate on blur
    validateField(field, values[field as keyof typeof values]);
  };

  const validateField = (field: string, value: string) => {
    let error = '';
    
    switch (field) {
      case 'cardNumber':
        if (!value) {
          error = 'Card number is required';
        } else if (!validateCardNumber(value)) {
          error = 'Invalid card number';
        }
        break;
      case 'cardHolderName':
        if (!value) {
          error = 'Cardholder name is required';
        } else if (value.length < 2) {
          error = 'Name must be at least 2 characters';
        }
        break;
      case 'expiry':
        if (!value) {
          error = 'Expiry date is required';
        } else if (!validateExpiryDate(value)) {
          error = 'Invalid expiry date';
        }
        break;
      case 'cvc':
        if (!value) {
          error = 'CVC is required';
        } else if (!validateCVC(value)) {
          error = 'Invalid CVC';
        }
        break;
    }
    
    setErrors(prev => ({ ...prev, [field]: error }));
    return !error;
  };

  const handleSubmit = () => {
    const fields = ['cardNumber', 'cardHolderName', 'expiry', 'cvc'];
    let hasErrors = false;
    
    fields.forEach(field => {
      const isValid = validateField(field, values[field as keyof typeof values]);
      if (!isValid) hasErrors = true;
      setTouched(prev => ({ ...prev, [field]: true }));
    });
    
    if (!hasErrors) {
      Alert.alert('Success', 'Card information is valid!');
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* Standalone Credit Card Examples */}
      <View style={styles.section}>
        {/* Default Card */}
        <CreditCard
          cardNumber="4111111111111111"
          cardHolderName="John Doe"
          expiry="12/25"
          cvc="123"
        />
        
        {/* Custom Theme Example */}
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

        {/* American Express Example */}
        <CreditCard
          cardNumber="378282246310005"
          cardHolderName="Alex Johnson"
          expiry="09/26"
          cvc="1234"
          customTheme={{
            gradient: {
              start: '#2E8B57',
              end: '#98FB98'
            }
          }}
        />
      </View>

      {/* Credit Card Form */}
      <View style={styles.section}>
        <CreditCardForm
          values={values}
          errors={errors}
          touched={touched}
          handleChange={handleChange}
          handleBlur={handleBlur}
        />
        <Button title="Submit" onPress={handleSubmit} />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  section: {
    padding: 20,
    marginBottom: 20,
  },
});

export default ExampleApp;
