// CreditCard.tsx
import { useEffect } from 'react';
import { View, Text, Image } from 'react-native';
import {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  interpolate,
} from 'react-native-reanimated';
import { AnimatedLinearGradient } from '../common/AnimatedLinearGradient';
import { Props } from './props';
import { styles } from './CreditCard.style';
import { FlipCard } from '../common/FlipCard';
import { CustomFlipCard } from '../common/CustomFlipCard';
import { getCardTheme } from '../../utils/cardThemes';
import { getCardType } from '../../utils/cardUtils';

export const CreditCard = ({
  cardNumber = '',
  cardHolderName = '',
  expiry = '',
  cvc = '',
  isBackVisible = false,
  cardType,
  customTheme,
  labels,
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

  const rotate = useSharedValue(0);
  const animationProgress = useSharedValue(0);

  useEffect(() => {
    if (finalCardType === 'unknown') {
      animationProgress.value = withTiming(0, { duration: flipConfig.duration * 2 });
    } else {
      // Kart tipi değiştiğinde yumuşak geçiş
      animationProgress.value = withTiming(1, { duration: flipConfig.duration * 2 });
    }
  }, [finalCardType, animationProgress, flipConfig.duration]);

  // Theme'i al ve custom theme ile merge et
  const baseTheme = getCardTheme(finalCardType);
  const currentTheme = {
    gradient: customTheme?.gradient || baseTheme.gradient,
    textColor: customTheme?.textColor || baseTheme.textColor,
    name: baseTheme.name,
  };

  // Labels
  const cardLabels = {
    cardholderName: labels?.cardholderName || 'CARDHOLDER NAME',
    expiry: labels?.expiry || 'EXPIRY',
    cvc: labels?.cvc || 'CVC',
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
              {finalCardType === "unknown" ? (
                null
              ) :
                <Image
                  source={
                    finalCardType === 'visa'
                      ? require('../../assets/images/visa.png')
                      : require('../../assets/images/master.png')
                  }
                  style={finalCardType === 'mastercard' ? styles.logo2 : styles.logo}
                  resizeMode="contain"
                />}
            </View>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginLeft: 24 }}>
              {renderCardNumberMasked(cardNumber)}
            </View>
            <View style={styles.bottomRow}>
              <Text style={[
                styles.name,
                { color: currentTheme.textColor }
              ]}>{cardHolderName.toUpperCase() || cardLabels.cardholderName.toUpperCase()}</Text>
              <View>
                <Text style={[
                  styles.expiryTitle,
                  { color: currentTheme.textColor }
                ]}>{cardLabels.expiry.toUpperCase()}</Text>
                <Text style={[
                  styles.expiry,
                  { color: currentTheme.textColor }
                ]}>{expiry || 'MM/YY'}</Text>
              </View>
            </View>
          </AnimatedLinearGradient>
        </View>
        <View style={[styles.card]}>
          <AnimatedLinearGradient
            cardType={finalCardType}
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

