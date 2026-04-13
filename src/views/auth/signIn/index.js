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
import { loginUser } from '../../../api/authApi';
import * as Keychain from 'react-native-keychain';

const SignInScreen = ({ navigation }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [emailError, setEmailError] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const [loading, setLoading] = useState(false);

    const passwordRef = useRef(null);

    const validateEmail = (val) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(val);
    };


    const handleSignIn = async () => {
        let hasError = false;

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
        } else {
            setPasswordError('');
        }

        if (hasError) return;

        try {
            setLoading(true);

            const response = await loginUser({
                email: email.trim(),
                password: password.trim(),
            });
            console.log('Login Success:', response.data);

            const token = response?.data?.data?.token;

            await Keychain.setGenericPassword('token', token);

            // navigation.replace('Home');
            navigation.reset({
                index: 0,
                routes: [{ name: 'Home' }],
            });

        } catch (error) {
            console.log('Login Error:', error?.response?.data || error.message);

            alert(
                error?.response?.data?.message || 'Login failed. Try again.'
            );
        } finally {
            setLoading(false);
        }
    };


    const handleForgotPassword = () => {
        // navigation.navigate('ForgotPassword');
    };

    const handleCreateAccount = () => {
        navigation?.navigate('SignUp');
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
                            title="Welcome Back"
                            subtitle="Sign in to continue"
                            onBack={handleBack}
                        />
                    </View>

                    {/* Inputs */}
                    <View style={styles.inputsSection}>
                        <InputField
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
                            onSubmitEditing={handleSignIn}
                            testID="password-input"
                        />
                    </View>

                    {/* Forgot password */}
                    <View style={styles.forgotPasswordRow}>
                        <TouchableOpacity onPress={handleForgotPassword} activeOpacity={0.7}>
                            <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Sign In Button */}
                    <Button
                        label="Sign In"
                        onPress={handleSignIn}
                        variant="primary"
                        loading={loading}
                    />

                    {/* Footer */}
                    <View style={styles.footerRow}>
                        <Text style={styles.footerText}>Don't have an account?</Text>
                        <TouchableOpacity onPress={handleCreateAccount} activeOpacity={0.7}>
                            <Text style={styles.footerLink}> Create Account</Text>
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
    inputsSection: {
        marginBottom: spacing.xs,
    },
    forgotPasswordRow: {
        alignItems: 'flex-end',
        marginBottom: spacing.xxxl,
        marginTop: spacing.xs,
    },
    forgotPasswordText: {
        fontSize: typography.fontSizeMD,
        fontWeight: typography.fontWeightMedium,
        color: Colors.forgotPassword,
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

export default SignInScreen;