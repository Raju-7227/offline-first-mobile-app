import { StyleSheet } from 'react-native';
import Colors from '../../../assets/styles/Colors';
import { typography, spacing } from '../../../assets/styles/CommonStyles';


const Styles = StyleSheet.create({
    main: {
        flex: 1,
        backgroundColor: Colors.authGateBg,
    },
    safeArea: {
        flex: 1,
    },
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: spacing.xxl,
        paddingBottom: spacing.lg,
    },
    topSection: {
        // flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    logoWrapper: {
        position: 'relative',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: spacing.xl,
    },
    appName: {
        fontSize: 34,
        fontWeight: typography.fontWeightExtraBold,
        color: Colors.white,
        letterSpacing: 2,
        marginBottom: 6,
    },
    appSubtitle: {
        fontSize: 15,
        fontWeight: typography.fontWeightRegular,
        color: Colors.subText,
        textAlign: 'center',
        letterSpacing: 0.3,
    },
    bottomSection: {
        width: '100%',
        paddingBottom: spacing.lg,
        marginTop: spacing.xl + 24
    },
    createAccountButton: {
        width: '100%',
        height: 56,
        backgroundColor: Colors.primaryButton,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: spacing.md,
        shadowColor: Colors.primaryButton,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.42,
        shadowRadius: 16,
        elevation: 10,
    },
    createAccountText: {
        fontSize: typography.fontSizeLG,
        fontWeight: typography.fontWeightSemiBold,
        color: Colors.primaryButtonText,
        letterSpacing: 0.3,
    },
    signInButton: {
        width: '100%',
        height: 56,
        backgroundColor: Colors.secondaryButton,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: Colors.secondaryButtonBorder,
        marginBottom: spacing.xxl,
    },
    signInText: {
        fontSize: typography.fontSizeLG,
        fontWeight: typography.fontWeightSemiBold,
        color: Colors.secondaryButtonText,
        letterSpacing: 0.3,
    },
    termsText: {
        fontSize: 12,
        fontWeight: typography.fontWeightRegular,
        color: Colors.termsText,
        textAlign: 'center',
        lineHeight: 18,
        marginTop: spacing.xl
    },
    logoImg: {
        width: 180,
        height: 180,
        marginLeft: 30
    },
    img: {
        width: '100%',
        height: '100%',
        resizeMode: 'contain',
    },
});

export default Styles;