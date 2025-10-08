import React, { useState } from 'react';
import { View, Button, StyleSheet, Text } from 'react-native';
import { CreditCard } from 'react-native-credit-cards';

export const CustomPlaceholdersExample = () => {
  const [isBackVisible, setIsBackVisible] = useState(false);
  
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Custom Placeholders Example</Text>
      
      {/* Default placeholders */}
      <Text style={styles.subtitle}>Default Placeholders</Text>
      <CreditCard
        isBackVisible={isBackVisible}
        cardType="visa"
      />
      
      {/* Custom placeholders */}
      <Text style={styles.subtitle}>Custom Placeholders</Text>
      <CreditCard
        isBackVisible={isBackVisible}
        cardType="mastercard"
        placeholders={{
          cardNumber: 'XXXX XXXX XXXX XXXX',
          cardHolderName: 'YOUR NAME HERE',
          expiry: 'MM/YYYY',
          cvc: 'XXX',
        }}
      />
      
      {/* Turkish placeholders */}
      <Text style={styles.subtitle}>Turkish Placeholders</Text>
      <CreditCard
        isBackVisible={isBackVisible}
        cardType="troy"
        placeholders={{
          cardNumber: '•••• •••• •••• ••••',
          cardHolderName: 'KART SAHİBİ ADI',
          expiry: 'AA/YY',
          cvc: 'CVV',
        }}
        labels={{
          cardholderName: 'KART SAHİBİ',
          expiry: 'SON KULLANMA',
          cvc: 'CVV',
        }}
      />
      
      {/* French placeholders */}
      <Text style={styles.subtitle}>French Placeholders</Text>
      <CreditCard
        isBackVisible={isBackVisible}
        cardType="visa"
        placeholders={{
          cardNumber: '•••• •••• •••• ••••',
          cardHolderName: 'NOM DU TITULAIRE',
          expiry: 'MM/AA',
          cvc: 'CVC',
        }}
        labels={{
          cardholderName: 'TITULAIRE DE LA CARTE',
          expiry: 'DATE D\'EXPIRATION',
          cvc: 'CVC',
        }}
      />
      
      {/* Partially filled card with custom placeholders */}
      <Text style={styles.subtitle}>Partially Filled with Custom Placeholders</Text>
      <CreditCard
        cardNumber="4532 1234"
        cardHolderName=""
        expiry=""
        cvc=""
        isBackVisible={isBackVisible}
        cardType="visa"
        placeholders={{
          cardNumber: '•••• •••• •••• ••••',
          cardHolderName: 'Enter Your Name',
          expiry: 'MM/YY',
          cvc: '•••',
        }}
      />
      
      <View style={styles.buttonContainer}>
        <Button
          title={isBackVisible ? "Show Front" : "Show Back"}
          onPress={() => setIsBackVisible(!isBackVisible)}
        />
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
    marginBottom: 20,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '600',
    marginVertical: 15,
    textAlign: 'center',
  },
  buttonContainer: {
    marginTop: 30,
  },
});