// CreditCard.tsx
import { useEffect, useRef } from 'react';
import { View, Text, Image } from 'react-native';
import {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  interpolate,
} from 'react-native-reanimated';
import { AnimatedLinearGradient } from '../common/AnimatedLinearGradient';
import { Props, CardType } from './props';
import { styles } from './CreditCard.style';
import { FlipCard } from '../common/FlipCard';
import { CustomFlipCard } from '../common/CustomFlipCard';
import { getCardTheme, getCardThemeWithCustom } from '../../utils/cardThemes';
import { getCardType } from '../../utils/cardUtils';

export const CreditCard = ({
  cardNumber = '',
  cardHolderName = '',
  expiry = '',
  cvc = '',
  isBackVisible = false,
  cardType,
  customTheme,
  customCardThemes,
  labels,
  placeholders,
  flipAnimation,
  useCustomFlipCard = false,
  autoDetectCardType = true,
}: Props) => {

  // Flip animation configuration
  const flipConfig = {
    duration: flipAnimation?.duration || 300,
    friction: flipAnimation?.friction || 8,
    perspective: flipAnimation?.perspective || 1000,
    flipHorizontal: flipAnimation?.flipHorizontal ?? true,
    flipVertical: flipAnimation?.flipVertical ?? false,
    useNativeFlip: flipAnimation?.useNativeFlip ?? true,
  };

  // Card type detection
  const detectedCardType = autoDetectCardType ? getCardType(cardNumber) : 'unknown';
  const finalCardType = cardType || detectedCardType;

  // Track previous card type for smooth transitions
  const previousCardTypeRef = useRef<CardType>(finalCardType);

  const rotate = useSharedValue(0);
  const animationProgress = useSharedValue(finalCardType === 'unknown' ? 0 : 1);

  // Store previous card type for animations
  const previousCardType = previousCardTypeRef.current;
  
  useEffect(() => {
    // Card type değiştiğinde animasyon başlat
    if (previousCardTypeRef.current !== finalCardType) {
      // Animasyon başlat - kart tipine göre
      if (finalCardType === 'unknown') {
        // Unknown'a dönerken 0'a git
        animationProgress.value = withTiming(0, { duration: flipConfig.duration * 2 });
      } else {
        // Diğer tiplerde 1'e git
        animationProgress.value = withTiming(1, { duration: flipConfig.duration * 2 });
      }
      
      // Previous type'ı güncelle (animasyon başladıktan sonra)
      setTimeout(() => {
        previousCardTypeRef.current = finalCardType;
      }, 50); // Küçük delay ile AnimatedLinearGradient'in doğru değerleri almasını sağla
    }
  }, [finalCardType, animationProgress, flipConfig.duration]);  // Theme'i al ve custom theme ile merge et
  const currentTheme = getCardThemeWithCustom(
    finalCardType,
    customCardThemes,
    customTheme
  );

  // Labels
  const cardLabels = {
    cardholderName: labels?.cardholderName || 'CARDHOLDER NAME',
    expiry: labels?.expiry || 'EXPIRY',
    cvc: labels?.cvc || 'CVC',
  };

  // Placeholders
  const cardPlaceholders = {
    cardNumber: placeholders?.cardNumber || '•••• •••• •••• ••••',
    cardHolderName: placeholders?.cardHolderName || 'CARDHOLDER NAME',
    expiry: placeholders?.expiry || 'MM/YY',
    cvc: placeholders?.cvc || '•••',
  };





  const frontStyle = useAnimatedStyle(() => {
    return {
      transform: [{ rotateY: `${interpolate(rotate.value, [0, 180], [0, 180])}deg` }],
      backfaceVisibility: 'hidden',
    };
  });

  const backStyle = useAnimatedStyle(() => {
    return {
      transform: [{ rotateY: `${interpolate(rotate.value, [0, 180], [180, 360])}deg` }],
      backfaceVisibility: 'hidden',
      position: 'absolute',
      top: 0,
    };
  });


  const formatCVCNumberWithMask = (raw: string): string => {
    const clean = raw.replace(/\D/g, ''); // sadece rakam
    return (clean + '•••').slice(0, 3); // 3
  };

  const renderCardLogo = (cardType: CardType) => {
    if (cardType === 'unknown') return null;

    const logoSources: Record<CardType, any> = {
      visa: require('../../assets/images/visa.png'),
      mastercard: require('../../assets/images/mastercard.png'),
      amex: require('../../assets/images/amex.png'),
      discover: require('../../assets/images/discover.png'),
      jcb: require('../../assets/images/jcb.png'),
      dinersclub: require('../../assets/images/dinersclub.png'),
      unionpay: require('../../assets/images/unionpay.png'),
      maestro: require('../../assets/images/maestro.png'),
      rupay: require('../../assets/images/rupay.png'),
      troy: require('../../assets/images/troy.png'),
      electron: require('../../assets/images/visa.png'), // Visa Electron - Visa logosunu kullan
      unknown: null,
    };

    const logoSource = logoSources[cardType];
    if (!logoSource) return null;

    return (
      <Image
        source={logoSource}
        style={styles.logo}
        resizeMode="contain"
      />
    );
  };

  const renderCardNumberMasked = (cardNumber: string) => {
    const clean = cardNumber.replace(/\D/g, '');
    const maxLength = 16;
    const bullets = '•'.repeat(maxLength - clean.length);
    const full = (clean + bullets).slice(0, maxLength);

    const grouped = full.match(/.{1,4}/g) || [];

    return grouped.map((group, groupIndex) => (
      <View key={groupIndex} style={{ flexDirection: 'row', marginRight: 8 }}>
        {group.split('').map((char, index) => (
          <Text
            key={index}
            style={[
              styles.char,
              { color: currentTheme.textColor }
            ]}
          >
            {char}
          </Text>
        ))}
      </View>
    ));
  };

  const FlipCardComponent = useCustomFlipCard ? CustomFlipCard : FlipCard;

  return (
    <View style={styles.container}>
      <FlipCardComponent
        friction={flipConfig.friction}
        perspective={flipConfig.perspective}
        flipHorizontal={flipConfig.flipHorizontal}
        flipVertical={flipConfig.flipVertical}
        style={styles.card}
        alignHeight={!useCustomFlipCard}
        flip={isBackVisible}
        {...(useCustomFlipCard && { duration: flipConfig.duration })}>
        <View style={[styles.card]}>
          <AnimatedLinearGradient
            cardType={finalCardType}
            previousCardType={previousCardTypeRef.current}
            animationProgress={animationProgress}
            customColors={currentTheme.gradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.gradient}>

            <View style={styles.topRow}>
              <Image
                source={
                  require('../../assets/images/chip.png')
                }
                style={styles.chip}
                resizeMode="contain"
              />
              {renderCardLogo(finalCardType)}
            </View>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginLeft: 24 }}>
              {renderCardNumberMasked(cardNumber)}
            </View>
            <View style={styles.bottomRow}>
              <Text style={[
                styles.name,
                { color: currentTheme.textColor }
              ]}>{cardHolderName.toUpperCase() || cardPlaceholders.cardHolderName.toUpperCase()}</Text>
              <View>
                <Text style={[
                  styles.expiryTitle,
                  { color: currentTheme.textColor }
                ]}>{cardLabels.expiry.toUpperCase()}</Text>
                <Text style={[
                  styles.expiry,
                  { color: currentTheme.textColor }
                ]}>{expiry || cardPlaceholders.expiry}</Text>
              </View>
            </View>
          </AnimatedLinearGradient>
        </View>
        <View style={[styles.card]}>
          <AnimatedLinearGradient
            cardType={finalCardType}
            previousCardType={previousCardType}
            animationProgress={animationProgress}
            customColors={currentTheme.gradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.gradient}>

            <View style={styles.strip} />
            <View style={styles.cvcContainer}>
              <Text style={[
                styles.cvcLabel,
                { color: currentTheme.textColor }
              ]}>{cardLabels.cvc.toUpperCase()}</Text>
              <View style={styles.cvcBox}>
                <Text style={[
                  styles.cvcText,
                  { color: '#000' }
                ]}>{formatCVCNumberWithMask(cvc)}</Text>
              </View>
            </View>
          </AnimatedLinearGradient>
        </View>
      </FlipCardComponent>
    </View>
  );
};

