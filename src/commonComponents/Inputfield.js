import React, { useState } from 'react';
import {
    View,
    TextInput,
    Text,
    TouchableOpacity,
    StyleSheet,
    Image,
} from 'react-native';
import Colors from '../assets/styles/Colors';
import { typography, spacing } from '../assets/styles/CommonStyles';
import { Images } from '../assets/styles/Images';

const InputField = ({
    placeholder,
    value,
    onChangeText,
    secureTextEntry = false,
    keyboardType = 'default',
    autoCapitalize = 'none',
    autoCorrect = false,
    errorMessage = '',
    leftIcon = null,
    showPasswordToggle = false,
    containerStyle = {},
    inputStyle = {},
    returnKeyType = 'next',
    onSubmitEditing,
    inputRef,
    testID,
}) => {
    const [isFocused, setIsFocused] = useState(false);
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);

    const handleFocus = () => setIsFocused(true);
    const handleBlur = () => setIsFocused(false);
    const togglePasswordVisibility = () => setIsPasswordVisible((prev) => !prev);

    const isSecure = secureTextEntry && !isPasswordVisible;

    return (
        <View style={[styles.wrapper, containerStyle]}>
            <View
                style={[
                    styles.inputContainer,
                    isFocused && styles.inputContainerFocused,
                    !!errorMessage && styles.inputContainerError,
                ]}
            >
                {/* {leftIcon && <View style={styles.leftIconContainer}>{leftIcon}</View>} */}
                {leftIcon && <View style={styles.iconContainer}>
                    <Image
                        source={leftIcon ?? require('../assets/images/email.png')}
                        style={styles.iconImage}
                    />
                </View>}

                <TextInput
                    ref={inputRef}
                    style={[styles.input, inputStyle]}
                    placeholder={placeholder}
                    placeholderTextColor={Colors.inputPlaceholder}
                    value={value}
                    onChangeText={onChangeText}
                    secureTextEntry={isSecure}
                    keyboardType={keyboardType}
                    autoCapitalize={autoCapitalize}
                    autoCorrect={autoCorrect}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    returnKeyType={returnKeyType}
                    onSubmitEditing={onSubmitEditing}
                    testID={testID}
                    selectionColor={Colors.primaryButton}
                />

                {showPasswordToggle && secureTextEntry && (
                    <TouchableOpacity
                        onPress={togglePasswordVisibility}
                        style={styles.rightIconContainer}
                        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                        activeOpacity={0.7}
                    >
                        <View style={styles.iconContainer}>
                            <Image
                                source={isPasswordVisible ? Images.showPass : Images.hidePass}
                                style={styles.iconImage}
                            />
                        </View>
                        {/* <EyeIcon visible={isPasswordVisible} /> */}
                    </TouchableOpacity>
                )}
            </View>

            {!!errorMessage && (
                <Text style={styles.errorText}>{errorMessage}</Text>
            )}
        </View>
    );
};

// Inline SVG-style Eye Icon using Text (replace with react-native-vector-icons in real project)
const EyeIcon = ({ visible }) => (
    <Text style={styles.eyeIconText}>{visible ? '👁' : '👁‍🗨'}</Text>
);

const styles = StyleSheet.create({
    wrapper: {
        marginBottom: spacing.md,
    },
    iconImage: {
        width: '100%',
        height: '100%',
        resizeMode: 'contain',
    },
    iconContainer: {
        width: 20,
        height: 20,
        marginRight: spacing.sm + 2,

    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.inputBg,
        borderRadius: 14,
        borderWidth: 1.5,
        borderColor: Colors.inputBorder,
        paddingHorizontal: spacing.lg,
        height: 56,
        shadowColor: Colors.shadow,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 6,
        elevation: 2,
    },
    inputContainerFocused: {
        borderColor: Colors.inputBorderFocused,
        shadowOpacity: 0.12,
        shadowRadius: 10,
        elevation: 4,
    },
    inputContainerError: {
        borderColor: '#E53E3E',
    },
    leftIconContainer: {
        marginRight: spacing.sm + 2,
        alignItems: 'center',
        justifyContent: 'center',
    },
    input: {
        flex: 1,
        fontSize: typography.fontSizeMD,
        fontWeight: typography.fontWeightRegular,
        color: Colors.inputText,
        paddingVertical: 0,
        height: '100%',
    },
    rightIconContainer: {
        marginLeft: spacing.sm,
        alignItems: 'center',
        justifyContent: 'center',
    },
    eyeIconText: {
        fontSize: 18,
        color: Colors.inputIcon,
    },
    errorText: {
        fontSize: typography.fontSizeXS,
        fontWeight: typography.fontWeightRegular,
        color: '#E53E3E',
        marginTop: spacing.xs,
        marginLeft: spacing.xs,
    },
});

export default InputField;