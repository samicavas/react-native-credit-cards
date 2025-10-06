import React from 'react';
import { View, ViewStyle } from 'react-native';

// Try to import react-native-flip-card, fallback to a simple view
let FlipCardComponent: any;

try {
  FlipCardComponent = require('react-native-flip-card').default;
} catch (error) {
  // Fallback implementation for when react-native-flip-card is not available
  FlipCardComponent = ({ 
    children, 
    style, 
    flip, 
    friction, 
    perspective, 
    flipHorizontal, 
    flipVertical, 
    alignHeight,
    ...props 
  }: FlipCardProps) => {
    const childrenArray = React.Children.toArray(children);
    const frontComponent = childrenArray[0];
    const backComponent = childrenArray[1];
    
    return (
      <View style={style} {...props}>
        {flip ? backComponent : frontComponent}
      </View>
    );
  };
}

interface FlipCardProps {
  children?: React.ReactNode;
  style?: ViewStyle;
  friction?: number;
  perspective?: number;
  flipHorizontal?: boolean;
  flipVertical?: boolean;
  flip?: boolean;
  alignHeight?: boolean;
}

export const FlipCard: React.FC<FlipCardProps> = (props) => {
  return <FlipCardComponent {...props} />;
};
