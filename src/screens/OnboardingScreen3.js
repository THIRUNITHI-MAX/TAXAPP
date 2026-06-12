import React from 'react';
import {
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
  StatusBar,
  Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

const { width, height } = Dimensions.get('window');

const OnboardingScreen3 = () => {
  const navigation = useNavigation();

  return (
    <>
      <StatusBar translucent backgroundColor="transparent" barStyle="dark-content" />

      {/* Tapping anywhere on the screen (incl. "Get Started" button in PNG) navigates to Login */}
      <TouchableOpacity
        style={styles.root}
        activeOpacity={1}
        onPress={() => navigation.replace('Login')}
      >
        <ImageBackground
          source={require('../../assets/onboarding3.png')}
          style={styles.imageBackground}
          resizeMode="stretch"
        />
      </TouchableOpacity>
    </>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#EAF2FF',
  },
  imageBackground: {
    width: width,
    height: height,
  },
});

export default OnboardingScreen3;
