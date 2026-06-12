import React, { useState } from 'react';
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

const ForgotPasswordScreen = () => {
  const navigation = useNavigation();
  const [email, setEmail] = useState('');

  // Email regex: letters, numbers, symbols, characters (e.g. thiru@gmail.com)
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const isEmailValid = email.length > 0 && emailRegex.test(email);

  const handleSend = () => {
    if (!email) {
      Alert.alert('Validation Error', 'Please enter your email.');
      return;
    }

    if (!isEmailValid) {
      Alert.alert('Validation Error', 'Invalid email format. E.g. thiru@gmail.com');
      return;
    }

    // Navigate to OTP verification screen
    navigation.navigate('OtpVerification');
  };

  const getBoxStyle = (value, isValid) => {
    if (!value) return styles.inputContainer;
    return [
      styles.inputContainer,
      isValid ? styles.inputContainerValid : styles.inputContainerInvalid
    ];
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor="#3D7093" />

      {/* Header Bar */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Logo container with crop to hide tagline */}
        <View style={styles.logoContainer}>
          <Image
            source={require('../../assets/icon.png')}
            style={styles.logoImage}
            resizeMode="contain"
          />
        </View>

        {/* Reset Password Section */}
        <Text style={styles.titleText}>Reset Password</Text>
        <Text style={styles.subtitleText}>
          Please enter your email, we will send verification code to your email.
        </Text>

        {/* Form Fields */}
        <View style={styles.formContainer}>
          {/* Email field */}
          <Text style={styles.label}>Email</Text>
          <View style={getBoxStyle(email, isEmailValid)}>
            <TextInput
              style={styles.input}
              placeholder="example@email.com"
              placeholderTextColor="#A0B0C0"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          {/* Send Button */}
          <TouchableOpacity 
            style={[styles.sendButton, !isEmailValid && styles.sendButtonDisabled]} 
            onPress={handleSend}
          >
            <Text style={styles.sendButtonText}>Send</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    height: 56,
    backgroundColor: '#3D7093', // Blue-grey matching forgetpassword.png header
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  backButton: {
    padding: 4,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 40,
    alignItems: 'stretch',
  },
  logoContainer: {
    height: 90,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    overflow: 'hidden',
  },
  logoImage: {
    height: 140, // Scaled larger to crop the tagline
    width: 260,
    marginTop: -10, // Adjust position to hide bottom text
  },
  titleText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#003580',
    marginTop: 25,
  },
  subtitleText: {
    fontSize: 16,
    color: '#7A8B9E',
    marginTop: 8,
    lineHeight: 22,
    marginBottom: 24,
  },
  formContainer: {
    width: '100%',
  },
  label: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#003580',
    marginBottom: 8,
  },
  inputContainer: {
    height: 52,
    backgroundColor: '#003580', // Dark blue input background
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 32,
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  inputContainerValid: {
    borderColor: '#74C043', // Green border when valid
  },
  inputContainerInvalid: {
    borderColor: '#FF3B30', // Red border when invalid
  },
  input: {
    flex: 1,
    height: '100%',
    color: '#FFFFFF',
    fontSize: 16,
  },
  sendButton: {
    height: 50,
    backgroundColor: '#003580', // Dark blue send button
    borderRadius: 25, // Capsule shape
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  sendButtonDisabled: {
    backgroundColor: '#A0B5D0', // Dimmed background when disabled/unsatisfied
    opacity: 0.8,
  },
  sendButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default ForgotPasswordScreen;
