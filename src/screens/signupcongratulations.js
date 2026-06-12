import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const SignupCongratulationsScreen = () => {
  const navigation = useNavigation();

  const handleGetStarted = () => {
    // Navigate to Welcome screen
    navigation.replace('Welcome');
  };

  return (
    <SafeAreaView style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      
      <View style={styles.container}>
        {/* Celebration Illustration / Icon */}
        <View style={styles.iconContainer}>
          <View style={styles.giftBoxLine} />
          <MaterialCommunityIcons name="gift-open-outline" size={80} color="#003580" />
          <View style={styles.sparkleLeft} />
          <View style={styles.sparkleRight} />
        </View>

        {/* Text Section */}
        <Text style={styles.titleText}>Congratulation!</Text>
        <Text style={styles.subtitleText}>
          your account is complete, please enjoy the best menu from us.
        </Text>

        {/* Get Started Button */}
        <TouchableOpacity style={styles.getStartedButton} onPress={handleGetStarted}>
          <Text style={styles.getStartedButtonText}>Get Started</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  iconContainer: {
    width: 150,
    height: 150,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
    position: 'relative',
  },
  giftBoxLine: {
    position: 'absolute',
    bottom: 20,
    width: 120,
    height: 2,
    backgroundColor: '#003580',
  },
  sparkleLeft: {
    position: 'absolute',
    top: 25,
    left: 25,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#EA4335',
  },
  sparkleRight: {
    position: 'absolute',
    top: 35,
    right: 25,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FFAB00',
  },
  titleText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#003580',
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitleText: {
    fontSize: 16,
    color: '#7A8B9E',
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 20,
    marginBottom: 48,
  },
  getStartedButton: {
    width: '100%',
    height: 50,
    backgroundColor: '#003580',
    borderRadius: 25, // Capsule shape matching signupcongratulations.png
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  getStartedButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default SignupCongratulationsScreen;
