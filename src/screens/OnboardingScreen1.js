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

const OnboardingScreen1 = () => {
  const navigation = useNavigation();

  return (
    <>
      <StatusBar translucent backgroundColor="transparent" barStyle="dark-content" />

      {/* Tapping anywhere on the screen navigates to Onboarding2 */}
      <TouchableOpacity
        style={styles.root}
        activeOpacity={1}
        onPress={() => navigation.navigate('Onboarding2')}
      >
        <ImageBackground
          source={require('../../assets/onboarding1.png')}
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

export default OnboardingScreen1;
