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

const SignupScreen = () => {
  const navigation = useNavigation();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Name condition: letters only (and spaces allowed)
  const nameRegex = /^[a-zA-Z\s]+$/;
  // Email condition: letters, numbers, symbols, characters (e.g. thiru@gmail.com)
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  // Password condition: number or letters (alphanumeric)
  const passwordRegex = /^[a-zA-Z0-9]+$/;

  const isNameValid = name.length > 0 && nameRegex.test(name);
  const isEmailValid = email.length > 0 && emailRegex.test(email);
  const isPasswordValid = password.length > 0 && passwordRegex.test(password);
  const isFormValid = isNameValid && isEmailValid && isPasswordValid;

  const getBoxStyle = (value, isValid) => {
    if (!value) return styles.inputContainer;
    return [
      styles.inputContainer,
      isValid ? styles.inputContainerValid : styles.inputContainerInvalid
    ];
  };

  const handleRegister = () => {
    if (!name) {
      Alert.alert('Validation Error', 'Please enter your name.');
      return;
    }

    if (!isNameValid) {
      Alert.alert('Validation Error', 'Name must contain only letters.');
      return;
    }

    if (!email) {
      Alert.alert('Validation Error', 'Please enter your email.');
      return;
    }

    if (!isEmailValid) {
      Alert.alert('Validation Error', 'Invalid email format. E.g. thiru@gmail.com');
      return;
    }

    if (!password) {
      Alert.alert('Validation Error', 'Please enter your password.');
      return;
    }

    if (!isPasswordValid) {
      Alert.alert('Validation Error', 'Password must contain only letters or numbers.');
      return;
    }

    // Navigate to Login screen after registration
    navigation.replace('SignupOtpVerification');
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

        {/* Signup Header */}
        <Text style={styles.titleText}>Sign Up</Text>
        <Text style={styles.subtitleText}>Create account and choose favorite menu</Text>

        {/* Form Fields */}
        <View style={styles.formContainer}>
          {/* Name field */}
          <Text style={styles.label}>Name</Text>
          <View style={getBoxStyle(name, isNameValid)}>
            <TextInput
              style={styles.input}
              placeholder="Your name"
              placeholderTextColor="#A0B0C0"
              value={name}
              onChangeText={setName}
            />
          </View>

          {/* Email field */}
          <Text style={styles.label}>Email</Text>
          <View style={getBoxStyle(email, isEmailValid)}>
            <TextInput
              style={styles.input}
              placeholder="Your email"
              placeholderTextColor="#A0B0C0"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          {/* Password field */}
          <Text style={styles.label}>Password</Text>
          <View style={getBoxStyle(password, isPasswordValid)}>
            <TextInput
              style={styles.input}
              placeholder="Your password"
              placeholderTextColor="#A0B0C0"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeIcon}>
              <Ionicons
                name={showPassword ? 'eye-outline' : 'eye-off-outline'}
                size={22}
                color="#FFFFFF"
              />
            </TouchableOpacity>
          </View>

          {/* Register Button */}
          <TouchableOpacity 
            style={[styles.registerButton, !isFormValid && styles.registerButtonDisabled]} 
            onPress={handleRegister}
          >
            <Text style={styles.registerButtonText}>Register</Text>
          </TouchableOpacity>
        </View>

        {/* Signin Redirect */}
        <View style={styles.signinRedirectContainer}>
          <Text style={styles.haveAccountText}>Have an account? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('Login')}>
            <Text style={styles.signinLinkText}>Sign In</Text>
          </TouchableOpacity>
        </View>

        {/* Terms and Disclaimer */}
        <Text style={styles.disclaimerText}>
          By clicking Register, you agree to our{' '}
          <Text style={styles.disclaimerBold} onPress={() => {/* Policy Action */}}>
            Terms and Data Policy.
          </Text>
        </Text>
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
    backgroundColor: '#3D7093', // Blue-grey matching signup.png header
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
    marginTop: 6,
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
    marginBottom: 16,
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
  eyeIcon: {
    padding: 4,
  },
  registerButton: {
    height: 50,
    backgroundColor: '#003580', // Dark blue register button
    borderRadius: 25, // Capsule shape
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  registerButtonDisabled: {
    backgroundColor: '#A0B5D0', // Dimmed background when disabled/unsatisfied
    opacity: 0.8,
  },
  registerButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  signinRedirectContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
    marginBottom: 40,
  },
  haveAccountText: {
    fontSize: 15,
    color: '#7A8B9E',
  },
  signinLinkText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#003580',
  },
  disclaimerText: {
    fontSize: 13,
    color: '#7A8B9E',
    textAlign: 'center',
    lineHeight: 18,
    paddingHorizontal: 20,
  },
  disclaimerBold: {
    fontWeight: 'bold',
    color: '#003580',
  },
});

export default SignupScreen;
