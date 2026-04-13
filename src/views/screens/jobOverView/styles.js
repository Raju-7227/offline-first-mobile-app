import { StyleSheet } from 'react-native';
import colors from '../../../assets/styles/Colors';

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: colors.background,
    },
    headerContainer: {
        backgroundColor: colors.white,
        paddingHorizontal: 4,
        marginBottom: 32,
    },
    scrollContent: {
        paddingHorizontal: 20,
        paddingBottom: 30,
    },
    budgetCard: {
        backgroundColor: colors.primary,
        borderRadius: 20,
        padding: 22,
        marginBottom: 14,
    },
    statusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#22C55E1A',
        alignSelf: 'flex-start',
        borderRadius: 20,
        paddingHorizontal: 15,
        paddingVertical: 6,
        marginBottom: 14,
        gap: 5,
    },
    statusDot: {
        width: 12,
        height: 12,
    },
    statusText: {
        fontSize: 12,
        fontWeight: '600',
        color: colors.activeGreen,
    },
    budgetLabel: {
        fontSize: 13,
        color: 'rgba(255,255,255,0.75)',
        marginBottom: 4,
    },
    budgetAmount: {
        fontSize: 36,
        fontWeight: '700',
        color: colors.white,
        letterSpacing: -0.5,
    },
    infoRow: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 14,
    },
    infoCard: {
        flex: 1,
        backgroundColor: colors.cardBackground,
        borderRadius: 16,
        padding: 16,
        shadowColor: colors.shadowColor,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    infoCardIcon: {
        fontSize: 20,
        marginBottom: 8,
    },
    infoCardLabel: {
        fontSize: 12,
        color: colors.textSecondary,
        marginBottom: 4,
    },
    infoCardValue: {
        fontSize: 15,
        fontWeight: '700',
        color: colors.textPrimary,
    },
    detailCard: {
        backgroundColor: colors.cardBackground,
        borderRadius: 16,
        padding: 16,
        marginBottom: 14,
        shadowColor: colors.shadowColor,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    detailCardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        marginBottom: 10,
    },
    detailIconSmall: {
        fontSize: 15,
        color: colors.primary,
    },
    detailCardTitle: {
        fontSize: 15,
        fontWeight: '700',
        color: colors.textPrimary,
    },
    detailCardBody: {
        fontSize: 14,
        color: colors.textPrimary,
        fontWeight: '400',
    },
    descriptionText: {
        color: colors.textSecondary,
        lineHeight: 21,
        marginTop: 6,
    },
    emptyTab: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    emptyTabText: {
        fontSize: 15,
        color: colors.textMuted,
    },
    imgIconWrapper: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: colors.iconLocationBg,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 10,
    },
    imgIcon: {
        height: 17,
        width: 17,
    },
    img: {
        width: '100%',
        height: '100%',
        resizeMode: 'contain',
    },
});

export default styles;