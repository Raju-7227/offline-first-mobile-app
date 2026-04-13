import {
    TouchableOpacity,
    Text,
    ActivityIndicator,
    StyleSheet,
} from 'react-native';
import Colors from '../assets/styles/Colors';
import { typography, spacing } from '../assets/styles/CommonStyles';

const Button = ({
    label,
    onPress,
    variant = 'primary', // 'primary' | 'secondary'
    loading = false,
    disabled = false,
    containerStyle = {},
    labelStyle = {},
    testID,
}) => {
    const isDisabled = disabled || loading;

    return (
        <TouchableOpacity
            onPress={onPress}
            disabled={isDisabled}
            activeOpacity={0.82}
            style={[
                styles.button,
                variant === 'primary' ? styles.primaryButton : styles.secondaryButton,
                isDisabled && styles.disabledButton,
                containerStyle,
            ]}
            testID={testID}
        >
            {loading ? (
                <ActivityIndicator
                    color={
                        variant === 'primary'
                            ? Colors.primaryButtonText
                            : Colors.secondaryButtonText
                    }
                    size="small"
                />
            ) : (
                <Text
                    style={[
                        styles.buttonLabel,
                        variant === 'primary'
                            ? styles.primaryLabel
                            : styles.secondaryLabel,
                        isDisabled && styles.disabledLabel,
                        labelStyle,
                    ]}
                >
                    {label}
                </Text>
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        width: '100%',
        height: 56,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
    },
    primaryButton: {
        backgroundColor: Colors.primaryButton,
        shadowColor: Colors.primaryButton,
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.38,
        shadowRadius: 14,
        elevation: 8,
    },
    secondaryButton: {
        backgroundColor: Colors.secondaryButton,
        borderWidth: 1,
        borderColor: Colors.secondaryButtonBorder,
    },
    disabledButton: {
        opacity: 0.55,
    },
    buttonLabel: {
        fontSize: typography.fontSizeLG,
        fontWeight: typography.fontWeightSemiBold,
        letterSpacing: 0.3,
    },
    primaryLabel: {
        color: Colors.primaryButtonText,
    },
    secondaryLabel: {
        color: Colors.secondaryButtonText,
    },
    disabledLabel: {
        opacity: 0.7,
    },
});

export default Button;