import React from 'react';
import { ViewStyle } from 'react-native';
import Animated, {
  useAnimatedProps,
  interpolateColor,
  SharedValue,
} from 'react-native-reanimated';
import { CardType } from '../creditCard/props';
import { cardThemes } from '../../utils/cardThemes';

interface AnimatedLinearGradientProps {
  cardType: CardType;
  previousCardType?: CardType;
  animationProgress: SharedValue<number>;
  customColors?: {
    start: string;
    end: string;
  };
  start?: { x: number; y: number };
  end?: { x: number; y: number };
  style?: ViewStyle;
  children?: React.ReactNode;
}

// Try to create animated version
let AnimatedLinearGradientComponent: any;

try {
  // For expo-linear-gradient
  const ExpoLinearGradient = require('expo-linear-gradient').LinearGradient;
  AnimatedLinearGradientComponent = Animated.createAnimatedComponent(ExpoLinearGradient);
} catch (error) {
  try {
    // For react-native-linear-gradient
    const RNLinearGradient = require('react-native-linear-gradient').default;
    AnimatedLinearGradientComponent = Animated.createAnimatedComponent(RNLinearGradient);
  } catch (error) {
    // Fallback to a simple View
    const { View } = require('react-native');
    AnimatedLinearGradientComponent = ({ colors, start, end, style, children, ...props }: any) => (
      <View style={[style, { backgroundColor: colors?.[0] || '#000' }]} {...props}>
        {children}
      </View>
    );
  }
}

export const AnimatedLinearGradient: React.FC<AnimatedLinearGradientProps> = ({
  cardType,
  previousCardType,
  animationProgress,
  customColors,
  start,
  end,
  style,
  children,
}) => {
  const animatedProps = useAnimatedProps(() => {
    // Her zaman unknown'dan başla, kart tipine geçiş yap
    const unknownTheme = cardThemes.unknown;
    const currentTheme = cardThemes[cardType];
    
    // Custom colors varsa kullan, yoksa theme'den al
    const targetColors = customColors || currentTheme.gradient;
    const sourceColors = unknownTheme.gradient; // Her zaman unknown'dan başla
    
    // Smooth transition between unknown (gray) and card type
    const startColor = interpolateColor(
      animationProgress.value,
      [0, 1],
      [sourceColors.start, targetColors.start]
    );
    
    const endColor = interpolateColor(
      animationProgress.value,
      [0, 1],
      [sourceColors.end, targetColors.end]
    );

    return {
      colors: [startColor, endColor],
    } as any;
  });

  return (
    <AnimatedLinearGradientComponent
      animatedProps={animatedProps}
      start={start}
      end={end}
      style={style}
    >
      {children}
    </AnimatedLinearGradientComponent>
  );
};
