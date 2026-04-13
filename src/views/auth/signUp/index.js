import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StatusBar,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from 'react-native';
import Colors from '../../../assets/styles/Colors';
import { typography, spacing } from '../../../assets/styles/CommonStyles';
import InputField from '../../../commonComponents/Inputfield';
import Button from '../../../commonComponents/Button';
import ScreenHeader from '../../../commonComponents/Header';
import { SafeAreaView } from 'react-native-safe-area-context';
import { registerUser } from '../../../api/authApi';

const SignUpScreen = ({ navigation }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [nameError, setNameError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const [loading, setLoading] = useState(false);

  const emailRef = useRef(null);
  const passwordRef = useRef(null);

  const validateEmail = (val) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(val);
  };



  const handleCreateAccount = async () => {
    let hasError = false;

    if (!fullName.trim()) {
      setNameError('Full name is required.');
      hasError = true;
    } else {
      setNameError('');
    }

    if (!email.trim()) {
      setEmailError('Email address is required.');
      hasError = true;
    } else if (!validateEmail(email.trim())) {
      setEmailError('Please enter a valid email address.');
      hasError = true;
    } else {
      setEmailError('');
    }

    if (!password.trim()) {
      setPasswordError('Password is required.');
      hasError = true;
    } else if (password.trim().length < 8) {
      setPasswordError('Password must be at least 8 characters.');
      hasError = true;
    } else {
      setPasswordError('');
    }

    if (hasError) return;

    try {
      setLoading(true);

      let res = await registerUser({
        name: fullName.trim(),
        email: email.trim(),
        password: password.trim(),
      });

      console.log('Signup Success:', res.data);
      alert('Account created successfully');

      navigation.navigate('SignIn');

    } catch (error) {
      console.log('Signup Error:', error?.response?.data || error.message);

      alert(
        error?.response?.data?.message || 'Signup failed. Try again.'
      );
    } finally {
      setLoading(false);
    }
  };



  const handleSignIn = () => {
    navigation?.navigate('SignIn');
  };

  const handleBack = () => {
    navigation?.goBack();
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.lightBg} />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.headerSection}>
            <ScreenHeader
              title="Create Account"
              subtitle="Join CJM today"
              onBack={handleBack}
            />
          </View>

          {/* Inputs */}
          <View style={styles.inputsSection}>
            <InputField
              placeholder="Full Name"
              value={fullName}
              onChangeText={(text) => {
                setFullName(text);
                if (nameError) setNameError('');
              }}
              autoCapitalize="words"
              leftIcon={require('../../../assets/images/profile.png')}
              errorMessage={nameError}
              returnKeyType="next"
              onSubmitEditing={() => emailRef.current?.focus()}
              testID="fullname-input"
            />

            <InputField
              inputRef={emailRef}
              placeholder="Email Address"
              value={email}
              onChangeText={(text) => {
                setEmail(text);
                if (emailError) setEmailError('');
              }}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              leftIcon={require('../../../assets/images/email.png')}
              errorMessage={emailError}
              returnKeyType="next"
              onSubmitEditing={() => passwordRef.current?.focus()}
              testID="email-input"
            />

            <InputField
              inputRef={passwordRef}
              placeholder="Password"
              value={password}
              onChangeText={(text) => {
                setPassword(text);
                if (passwordError) setPasswordError('');
              }}
              secureTextEntry
              showPasswordToggle
              leftIcon={require('../../../assets/images/lock.png')}
              errorMessage={passwordError}
              returnKeyType="done"
              onSubmitEditing={handleCreateAccount}
              testID="password-input"
            />
          </View>

          {/* Password Hint */}
          <Text style={styles.passwordHint}>
            Password must be at least 8 characters
          </Text>

          <Button
            label="Create Account"
            onPress={handleCreateAccount}
            variant="primary"
            loading={loading}
          />
          <View style={styles.footerRow}>
            <Text style={styles.footerText}>Already have an account?</Text>
            <TouchableOpacity onPress={handleSignIn} activeOpacity={0.7}>
              <Text style={styles.footerLink}> Sign In</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.lightBg,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: spacing.xxl,
    paddingTop: spacing.xxl,
    paddingBottom: spacing.xxxl,
  },
  headerSection: {
    marginBottom: spacing.xxxl,
  },
  passwordHint: {
    fontSize: typography.fontSizeSM,
    fontWeight: typography.fontWeightRegular,
    color: Colors.hintText,
    marginTop: 2,
    marginBottom: spacing.xxxl,
    marginLeft: spacing.xs,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.xl,
  },
  footerText: {
    fontSize: typography.fontSizeMD,
    fontWeight: typography.fontWeightRegular,
    color: Colors.subText,
  },
  footerLink: {
    fontSize: typography.fontSizeMD,
    fontWeight: typography.fontWeightBold,
    color: Colors.linkText,
  },
});

export default SignUpScreen;