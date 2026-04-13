import { StyleSheet, Dimensions } from 'react-native';
import Colors from '../../../assets/styles/Colors';
import { typography, spacing } from '../../../assets/styles/CommonStyles';

const { width } = Dimensions.get('window');

const signInStyles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.lightBg,
    },
    safeArea: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: spacing.xxl,
        paddingTop: spacing.xxl,
        paddingBottom: spacing.xxxl,
    },
    headerSection: {
        marginBottom: spacing.xxxl + spacing.md,
    },
    inputsSection: {
        marginBottom: spacing.sm,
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
        marginLeft: spacing.xs,
    },
});

export default signInStyles;