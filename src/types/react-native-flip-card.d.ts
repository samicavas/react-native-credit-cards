declare module 'react-native-flip-card' {
  import { ReactNode } from 'react';
  import { ViewStyle } from 'react-native';

  interface FlipCardProps {
    children?: ReactNode;
    style?: ViewStyle;
    friction?: number;
    perspective?: number;
    flipHorizontal?: boolean;
    flipVertical?: boolean;
    flip?: boolean;
    alignHeight?: boolean;
  }

  const FlipCard: React.ComponentType<FlipCardProps>;
  export default FlipCard;
}

declare module 'expo-linear-gradient' {
  import { ViewStyle } from 'react-native';
  
  interface LinearGradientProps {
    colors: string[];
    start?: { x: number; y: number };
    end?: { x: number; y: number };
    style?: ViewStyle;
    children?: React.ReactNode;
  }

  export const LinearGradient: React.ComponentType<LinearGradientProps>;
}
