import React, { useState } from 'react';
import { View, Button, StyleSheet, Text } from 'react-native';
import { CreditCard } from 'react-native-credit-cards';

export const CustomCardThemesExample = () => {
  const [isBackVisible, setIsBackVisible] = useState(false);
  
  // Tüm kart tiplerini override etmek
  const customCardThemes = {
    visa: {
      gradient: {
        start: '#FF6B6B',
        end: '#FF8E8E'
      },
      textColor: '#FFFFFF'
    },
    mastercard: {
      gradient: {
        start: '#4ECDC4',
        end: '#44A08D'
      },
      textColor: '#FFFFFF'
    },
    amex: {
      gradient: {
        start: '#A8E6CF',
        end: '#88D8A3'
      },
      textColor: '#333333'
    }
  };
  
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Custom Card Themes Example</Text>
      
      {/* Visa with custom theme */}
      <Text style={styles.subtitle}>Visa - Custom Pink Theme</Text>
      <CreditCard
        cardNumber="4532 1234 5678 9012"
        cardHolderName="John Doe"
        expiry="12/25"
        cvc="123"
        isBackVisible={isBackVisible}
        cardType="visa"
        customCardThemes={customCardThemes}
      />
      
      {/* Mastercard with custom theme */}
      <Text style={styles.subtitle}>Mastercard - Custom Teal Theme</Text>
      <CreditCard
        cardNumber="5555 4444 3333 2222"
        cardHolderName="Jane Smith"
        expiry="06/28"
        cvc="456"
        isBackVisible={isBackVisible}
        cardType="mastercard"
        customCardThemes={customCardThemes}
      />
      
      {/* Amex with custom theme */}
      <Text style={styles.subtitle}>Amex - Custom Green Theme</Text>
      <CreditCard
        cardNumber="3782 822463 10005"
        cardHolderName="Mike Johnson"
        expiry="09/27"
        cvc="789"
        isBackVisible={isBackVisible}
        cardType="amex"
        customCardThemes={customCardThemes}
      />
      
      {/* Discover with default theme (not overridden) */}
      <Text style={styles.subtitle}>Discover - Default Theme</Text>
      <CreditCard
        cardNumber="6011 1111 1111 1117"
        cardHolderName="Sarah Wilson"
        expiry="03/26"
        cvc="321"
        isBackVisible={isBackVisible}
        cardType="discover"
        customCardThemes={customCardThemes}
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
    marginVertical: 10,
    textAlign: 'center',
  },
  buttonContainer: {
    marginTop: 30,
  },
});
