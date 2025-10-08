import React, { useState } from 'react';
import { View, Button, StyleSheet } from 'react-native';
import { CreditCard } from 'react-native-credit-cards';

export const CustomFlipAnimationExample = () => {
  const [isBackVisible, setIsBackVisible] = useState(false);
  
  return (
    <View style={styles.container}>
      {/* Varsayılan FlipCard */}
      <CreditCard
        cardNumber="4532 1234 5678 9012"
        cardHolderName="John Doe"
        expiry="12/25"
        cvc="123"
        isBackVisible={isBackVisible}
        cardType="visa"
      />
      
      {/* Custom FlipCard (react-native-reanimated ile) */}
      <CreditCard
        cardNumber="5555 4444 3333 2222"
        cardHolderName="Jane Smith"
        expiry="06/28"
        cvc="456"
        isBackVisible={isBackVisible}
        cardType="mastercard"
        useCustomFlipCard={true}
        flipAnimation={{
          duration: 500,
          friction: 6,
          perspective: 1200,
          flipHorizontal: true,
          flipVertical: false,
        }}
      />
      
      {/* Custom FlipCard (vertical flip) */}
      <CreditCard
        cardNumber="3782 822463 10005"
        cardHolderName="Mike Johnson"
        expiry="09/27"
        cvc="789"
        isBackVisible={isBackVisible}
        cardType="amex"
        useCustomFlipCard={true}
        flipAnimation={{
          duration: 800,
          friction: 4,
          perspective: 1500,
          flipHorizontal: false,
          flipVertical: true,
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
  buttonContainer: {
    marginTop: 30,
  },
});
