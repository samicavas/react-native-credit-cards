import React from 'react';
import { ViewStyle } from 'react-native';
import Animated, {
  useAnimatedStyle,
  withTiming,
  interpolate,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

interface CustomFlipCardProps {
  children: [React.ReactNode, React.ReactNode]; // Front and back components
  flip: boolean;
  style?: ViewStyle;
  duration?: number;
  friction?: number;
  perspective?: number;
  flipHorizontal?: boolean;
  flipVertical?: boolean;
  useSpring?: boolean;
}

export const CustomFlipCard: React.FC<CustomFlipCardProps> = ({
  children,
  flip,
  style,
  duration = 300,
  friction = 8,
  perspective = 1000,
  flipHorizontal = true,
  flipVertical = false,
  useSpring = false,
}) => {
  const rotate = useSharedValue(0);

  React.useEffect(() => {
    if (useSpring) {
      rotate.value = withSpring(flip ? 180 : 0, {
        damping: friction,
        stiffness: 100,
      });
    } else {
      rotate.value = withTiming(flip ? 180 : 0, { duration });
    }
  }, [flip, duration, friction, useSpring]);

  const frontAnimatedStyle = useAnimatedStyle(() => {
    const rotateValue = interpolate(rotate.value, [0, 180], [0, 180]);
    
    if (flipHorizontal) {
      return {
        transform: [
          { perspective },
          { rotateY: `${rotateValue}deg` },
        ],
        backfaceVisibility: 'hidden',
      } as any;
    } else {
      return {
        transform: [
          { perspective },
          { rotateX: `${rotateValue}deg` },
        ],
        backfaceVisibility: 'hidden',
      } as any;
    }
  });

  const backAnimatedStyle = useAnimatedStyle(() => {
    const rotateValue = interpolate(rotate.value, [0, 180], [180, 360]);
    
    if (flipHorizontal) {
      return {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        transform: [
          { perspective },
          { rotateY: `${rotateValue}deg` },
        ],
        backfaceVisibility: 'hidden',
      } as any;
    } else {
      return {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        transform: [
          { perspective },
          { rotateX: `${rotateValue}deg` },
        ],
        backfaceVisibility: 'hidden',
      } as any;
    }
  });

  const [frontComponent, backComponent] = children;

  return (
    <Animated.View style={style}>
      <Animated.View style={frontAnimatedStyle}>
        {frontComponent}
      </Animated.View>
      <Animated.View style={backAnimatedStyle}>
        {backComponent}
      </Animated.View>
    </Animated.View>
  );
};
