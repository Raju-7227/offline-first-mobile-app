import { StyleSheet } from 'react-native';
import colors from '../../../assets/styles/Colors';


const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: colors.background,
    },
    flex: {
        flex: 1,
    },
    scrollContent: {
        paddingHorizontal: 20,
        paddingTop: 10,
        paddingBottom: 10,
    },
    sectionIcon: {
        fontSize: 18,
        color: colors.iconBlue,
    },
    prefixText: {
        fontSize: 14,
        color: colors.textSecondary,
    },
    dollarPrefix: {
        fontSize: 16,
        fontWeight: '500',
        color: colors.textSecondary,
    },
    buttonWrapper: {
        marginTop: 8,
    },
});

export default styles;