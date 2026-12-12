import React from 'react';
import { Image } from 'react-native';

// Shows the whole icon, never cropped. `size` = width and height.
export default function AppLogo({ size = 110, style }) {
  return (
    <Image
      source={require('../assets/icon.png')}
      style={[{ width: size, height: size, resizeMode: 'contain' }, style]}
    />
  );
}