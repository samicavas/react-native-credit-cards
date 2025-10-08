import React, { useState } from 'react';
import { View, Button, StyleSheet, Text, ScrollView } from 'react-native';
import { CreditCard, CardType } from 'react-native-credit-cards';

export const AllCardTypesExample = () => {
  const [isBackVisible, setIsBackVisible] = useState(false);
  
  // Sample card numbers for each type
  const cardExamples: Array<{
    type: CardType;
    number: string;
    name: string;
    expiry: string;
    cvc: string;
    hasLogo: boolean;
  }> = [
    {
      type: 'visa',
      number: '4532 1234 5678 9012',
      name: 'John Doe',
      expiry: '12/25',
      cvc: '123',
      hasLogo: true
    },
    {
      type: 'mastercard',
      number: '5555 4444 3333 2222',
      name: 'Jane Smith',
      expiry: '06/28',
      cvc: '456',
      hasLogo: true
    },
    {
      type: 'amex',
      number: '3782 822463 10005',
      name: 'Mike Johnson',
      expiry: '09/27',
      cvc: '7890',
      hasLogo: true
    },
    {
      type: 'discover',
      number: '6011 1111 1111 1117',
      name: 'Sarah Wilson',
      expiry: '03/26',
      cvc: '321',
      hasLogo: true
    },
    {
      type: 'jcb',
      number: '3530 1113 3330 0000',
      name: 'Takeshi Yamada',
      expiry: '11/29',
      cvc: '654',
      hasLogo: true
    },
    {
      type: 'dinersclub',
      number: '3056 9309 0259 04',
      name: 'Robert Brown',
      expiry: '08/25',
      cvc: '987',
      hasLogo: true
    },
    {
      type: 'unionpay',
      number: '6212 3456 7890 1234',
      name: 'Li Wei',
      expiry: '04/27',
      cvc: '159',
      hasLogo: true
    },
    {
      type: 'maestro',
      number: '5018 4567 8901 2345',
      name: 'Anna Mueller',
      expiry: '02/28',
      cvc: '753',
      hasLogo: true
    },
    {
      type: 'rupay',
      number: '6521 1234 5678 9012',
      name: 'Raj Patel',
      expiry: '07/26',
      cvc: '852',
      hasLogo: true
    },
    {
      type: 'troy',
      number: '9792 1234 5678 9012',
      name: 'Ahmet Özkan',
      expiry: '10/25',
      cvc: '741',
      hasLogo: true
    },
    {
      type: 'electron',
      number: '4026 1234 5678 9012',
      name: 'Emily Davis',
      expiry: '01/27',
      cvc: '963',
      hasLogo: true
    }
  ];
  
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>All Supported Card Types</Text>
      <Text style={styles.subtitle}>11 Different Card Types with Unique Themes</Text>
      
      {cardExamples.map((card, index) => (
        <View key={card.type} style={styles.cardContainer}>
          <Text style={styles.cardTitle}>
            {card.type.toUpperCase()} - {card.name} {card.hasLogo ? '✅' : '❌'}
          </Text>
          <CreditCard
            cardNumber={card.number}
            cardHolderName={card.name}
            expiry={card.expiry}
            cvc={card.cvc}
            cardType={card.type}
            isBackVisible={isBackVisible}
            autoDetectCardType={false}
          />
        </View>
      ))}
      
      <View style={styles.buttonContainer}>
        <Button
          title={isBackVisible ? "Show All Fronts" : "Show All Backs"}
          onPress={() => setIsBackVisible(!isBackVisible)}
        />
      </View>
      
      <View style={styles.infoContainer}>
        <Text style={styles.infoTitle}>Auto-Detection Test</Text>
        <Text style={styles.infoText}>
          Try entering these numbers to see auto-detection in action:
        </Text>
        <Text style={styles.infoText}>• 4532... → Visa</Text>
        <Text style={styles.infoText}>• 5555... → Mastercard</Text>
        <Text style={styles.infoText}>• 3782... → Amex</Text>
        <Text style={styles.infoText}>• 6011... → Discover</Text>
        <Text style={styles.infoText}>• 3530... → JCB</Text>
        <Text style={styles.infoText}>• 3056... → Diners Club</Text>
        <Text style={styles.infoText}>• 6212... → UnionPay</Text>
        <Text style={styles.infoText}>• 5018... → Maestro</Text>
        <Text style={styles.infoText}>• 6521... → RuPay</Text>
        <Text style={styles.infoText}>• 9792... → Troy</Text>
        <Text style={styles.infoText}>• 4026... → Electron</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 30,
    textAlign: 'center',
  },
  cardContainer: {
    marginBottom: 30,
    alignItems: 'center',
    width: '100%',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 15,
    textAlign: 'center',
  },
  buttonContainer: {
    marginVertical: 20,
  },
  infoContainer: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    marginTop: 20,
    width: '100%',
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  infoText: {
    fontSize: 14,
    marginBottom: 5,
    color: '#333',
  },
});