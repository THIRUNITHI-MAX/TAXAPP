import React, { useState, useRef } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

const SignupOtpVerificationScreen = () => {
  const navigation = useNavigation();
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const inputs = useRef([]);

  const handleChangeText = (text, index) => {
    // Only allow numbers
    const cleanedText = text.replace(/[^0-9]/g, '');
    const newOtp = [...otp];
    newOtp[index] = cleanedText;
    setOtp(newOtp);

    // Auto-focus next input if a digit is entered
    if (cleanedText !== '' && index < 5) {
      inputs.current[index + 1].focus();
    }
  };

  const handleKeyPress = (e, index) => {
    // Auto-focus previous input if backspace is pressed on an empty input
    if (e.nativeEvent.key === 'Backspace' && otp[index] === '' && index > 0) {
      inputs.current[index - 1].focus();
    }
  };

  const handleVerify = () => {
    const otpCode = otp.join('');
    if (otpCode.length < 6 || !/^\d{6}$/.test(otpCode)) {
      Alert.alert('Validation Error', 'Please enter a valid 6-digit OTP number.');
      return;
    }
    // Navigate to Welcome screen on successful registration OTP verification
    navigation.replace('SignupCongratulations');
  };

  const handleResend = () => {
    setOtp(['', '', '', '', '', '']);
    Alert.alert('OTP Resent', 'A new 6-digit verification code has been sent to your email.');
    if (inputs.current[0]) {
      inputs.current[0].focus();
    }
  };

  return (
    <SafeAreaView style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Back Button */}
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#003580" />
        </TouchableOpacity>

        {/* Logo Container */}
        <View style={styles.logoContainer}>
          <Image
            source={require('../../assets/icon.png')}
            style={styles.logoImage}
            resizeMode="contain"
          />
        </View>

        {/* Dark Blue Verification Card */}
        <View style={styles.card}>
          {/* Shield Icon Container */}
          <View style={styles.shieldIconWrapper}>
            <View style={styles.shieldCircle}>
              <Ionicons name="shield-checkmark" size={32} color="#FFFFFF" />
            </View>
          </View>

          {/* Titles */}
          <Text style={styles.cardTitle}>Verify Your Email</Text>
          <Text style={styles.cardSubtitle}>
            We've sent a 6-digit verification code to your email.
          </Text>

          {/* OTP Box Inputs */}
          <View style={styles.otpInputRow}>
            {otp.map((digit, index) => (
              <TextInput
                key={index}
                style={styles.otpBox}
                keyboardType="number-pad"
                maxLength={1}
                onChangeText={(text) => handleChangeText(text, index)}
                onKeyPress={(e) => handleKeyPress(e, index)}
                value={digit}
                ref={(ref) => (inputs.current[index] = ref)}
                textAlign="center"
              />
            ))}
          </View>

          {/* Verify OTP Button */}
          <TouchableOpacity style={styles.verifyButton} onPress={handleVerify}>
            <Text style={styles.verifyButtonText}>Verify OTP</Text>
          </TouchableOpacity>

          {/* Resend Options */}
          <Text style={styles.didNotReceiveText}>Didn't receive the code?</Text>
          <TouchableOpacity onPress={handleResend}>
            <Text style={styles.resendText}>Resend OTP</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  backButton: {
    padding: 8,
    alignSelf: 'flex-start',
    marginLeft: 16,
    marginTop: 10,
  },
  scrollContent: {
    paddingBottom: 40,
    alignItems: 'stretch',
  },
  logoContainer: {
    height: 90,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
    marginBottom: 20,
    overflow: 'hidden',
  },
  logoImage: {
    height: 140,
    width: 260,
    marginTop: -10,
  },
  card: {
    backgroundColor: '#345D95', // Muted dark blue card matching signupotpverification.png
    borderRadius: 16,
    marginHorizontal: 20,
    paddingVertical: 32,
    paddingHorizontal: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 5,
  },
  shieldIconWrapper: {
    marginBottom: 20,
  },
  shieldCircle: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 10,
    textAlign: 'center',
  },
  cardSubtitle: {
    fontSize: 14,
    color: '#E0EEFF',
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  otpInputRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 28,
  },
  otpBox: {
    width: 42,
    height: 48,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    fontSize: 20,
    fontWeight: 'bold',
    color: '#345D95',
  },
  verifyButton: {
    width: '100%',
    height: 50,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  verifyButtonText: {
    color: '#345D95',
    fontSize: 16,
    fontWeight: 'bold',
  },
  didNotReceiveText: {
    fontSize: 14,
    color: '#D4E2F5',
    marginBottom: 6,
  },
  resendText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
});

export default SignupOtpVerificationScreen;
