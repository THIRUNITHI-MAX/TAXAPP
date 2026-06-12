import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

const ResetPasswordScreen = () => {
  const navigation = useNavigation();
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // New Password condition: letters or numbers
  const passwordRegex = /^[a-zA-Z0-9]+$/;
  const isNewPasswordValid = newPassword.length > 0 && passwordRegex.test(newPassword);
  
  // Confirm Password condition: must be same as newPassword and not empty
  const isConfirmPasswordValid = confirmPassword.length > 0 && confirmPassword === newPassword;
  
  const isFormValid = isNewPasswordValid && isConfirmPasswordValid;

  const getBoxStyle = (value, isValid) => {
    if (!value) return styles.inputContainer;
    return [
      styles.inputContainer,
      isValid ? styles.inputContainerValid : styles.inputContainerInvalid
    ];
  };

  const handleSend = () => {
    if (!newPassword) {
      Alert.alert('Validation Error', 'Please enter your new password.');
      return;
    }

    if (!isNewPasswordValid) {
      Alert.alert('Validation Error', 'New password must contain only letters or numbers.');
      return;
    }

    if (!confirmPassword) {
      Alert.alert('Validation Error', 'Please confirm your new password.');
      return;
    }

    if (!isConfirmPasswordValid) {
      Alert.alert('Validation Error', 'Passwords do not match.');
      return;
    }

    // Navigate to Success screen
    navigation.navigate('Success');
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
        {/* New Password Section */}
        <Text style={styles.titleText}>New Password</Text>
        <Text style={styles.subtitleText}>
          Create your new password, so you can login to your account.
        </Text>

        {/* Form Fields */}
        <View style={styles.formContainer}>
          {/* New Password field */}
          <Text style={styles.label}>New Password</Text>
          <View style={getBoxStyle(newPassword, isNewPasswordValid)}>
            <TextInput
              style={styles.input}
              placeholder="••••••"
              placeholderTextColor="#A0B0C0"
              value={newPassword}
              onChangeText={setNewPassword}
              secureTextEntry={!showNewPassword}
              autoCapitalize="none"
            />
            <TouchableOpacity onPress={() => setShowNewPassword(!showNewPassword)} style={styles.eyeIcon}>
              <Ionicons
                name={showNewPassword ? 'eye-outline' : 'eye-off-outline'}
                size={22}
                color="#FFFFFF"
              />
            </TouchableOpacity>
          </View>

          {/* Confirm Password field */}
          <Text style={styles.label}>Confirm Password</Text>
          <View style={getBoxStyle(confirmPassword, isConfirmPasswordValid)}>
            <TextInput
              style={styles.input}
              placeholder="Your password"
              placeholderTextColor="#A0B0C0"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry={!showConfirmPassword}
              autoCapitalize="none"
            />
            <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)} style={styles.eyeIcon}>
              <Ionicons
                name={showConfirmPassword ? 'eye-outline' : 'eye-off-outline'}
                size={22}
                color="#FFFFFF"
              />
            </TouchableOpacity>
          </View>

          {/* Send Button */}
          <TouchableOpacity 
            style={[styles.sendButton, !isFormValid && styles.sendButtonDisabled]} 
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
    backgroundColor: '#3D7093', // Blue-grey matching resetpassword.png header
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
  titleText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#003580',
    marginTop: 35,
  },
  subtitleText: {
    fontSize: 16,
    color: '#7A8B9E',
    marginTop: 8,
    lineHeight: 22,
    marginBottom: 32,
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
    marginBottom: 20,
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
  sendButton: {
    height: 50,
    backgroundColor: '#003580', // Dark blue send button
    borderRadius: 25, // Capsule shape
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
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

export default ResetPasswordScreen;
