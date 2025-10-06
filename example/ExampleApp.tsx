import React, { useState } from 'react';
import { View, Button, Alert } from 'react-native';
import { CreditCardForm, validateCardNumber, validateExpiryDate, validateCVC } from 'react-native-credit-cards';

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
    <View style={{ flex: 1, padding: 20, backgroundColor: '#f5f5f5' }}>
      <CreditCardForm
        values={values}
        errors={errors}
        touched={touched}
        handleChange={handleChange}
        handleBlur={handleBlur}
      />
      <Button title="Submit" onPress={handleSubmit} />
    </View>
  );
};

export default ExampleApp;
