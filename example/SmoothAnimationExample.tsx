import React, { useState } from 'react';
import { View, TextInput, StyleSheet, Text } from 'react-native';
import { CreditCard } from 'react-native-credit-cards';

export const SmoothAnimationExample = () => {
  const [cardNumber, setCardNumber] = useState('');
  
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Smooth Color Transitions</Text>
      <Text style={styles.subtitle}>Type and delete card numbers to see smooth animations</Text>
      
      <CreditCard
        cardNumber={cardNumber}
        cardHolderName="John Doe"
        expiry="12/25"
        cvc="123"
        autoDetectCardType={true}
      />
      
      <TextInput
        style={styles.input}
        placeholder="Enter card number (try: 4343, 5555, then delete)"
        value={cardNumber}
        onChangeText={setCardNumber}
        keyboardType="numeric"
      />
      
      <View style={styles.examples}>
        <Text style={styles.exampleTitle}>Try these examples:</Text>
        <Text style={styles.example}>• Type "4343" → See Visa animation (Purple)</Text>
        <Text style={styles.example}>• Type "5555" → See Mastercard animation (Black)</Text>
        <Text style={styles.example}>• Type "3782" → See Amex animation (Silver)</Text>
        <Text style={styles.example}>• Delete all → See smooth return to gray</Text>
        <Text style={styles.example}>• Try "9792" → Troy (Teal) animation</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 30,
    textAlign: 'center',
  },
  input: {
    width: '100%',
    height: 50,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 15,
    marginTop: 30,
    backgroundColor: '#fff',
    fontSize: 16,
  },
  examples: {
    marginTop: 30,
    alignItems: 'flex-start',
  },
  exampleTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  example: {
    fontSize: 14,
    marginBottom: 5,
    color: '#333',
  },
});