import { StyleSheet } from 'react-native';
import Colors from '../../assets/styles/Colors';
import { typography, spacing, radius, shadow, SCREEN_WIDTH } from '../../assets/styles/CommonStyles';

const homeStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.screenBg,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: 100,
  },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: spacing.xl,
    paddingBottom: spacing.lg,
    // backgroundColor: Colors.white,
  },
  mainHeader: {
    backgroundColor: Colors.white,
    paddingHorizontal: spacing.xl,
    marginHorizontal: -spacing.xl,
    marginVertical: spacing.xxl
  },
  metaIcon: {
    width: 16,
    height: 16,
  },
  img: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  welcomeText: {
    fontSize: typography.fontSizeSM,
    fontWeight: typography.fontWeightRegular,
    color: Colors.textWelcome,
    marginBottom: 2,
  },
  nameText: {
    fontSize: typography.fontSizeXXL,
    fontWeight: typography.fontWeightBold,
    color: Colors.textPrimary,
    letterSpacing: 0.2,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: radius.full,
    backgroundColor: Colors.avatarBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: typography.fontSizeLG,
    fontWeight: typography.fontWeightBold,
    color: Colors.avatarText,
  },

  // Search
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.searchBg,
    borderRadius: radius.full,
    paddingHorizontal: spacing.lg,
    height: 54,
    marginBottom: spacing.xl,
  },
  searchIcon: {
    height: 20,
    width: 20,
    marginRight: spacing.sm,
  },
  img: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  searchInput: {
    flex: 1,
    fontSize: typography.fontSizeMD,
    color: Colors.textPrimary,
    paddingVertical: 0,
  },

  // Section header
  sectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontSize: typography.fontSizeLG,
    fontWeight: typography.fontWeightBold,
    color: Colors.textPrimary,
  },
  viewAllText: {
    fontSize: typography.fontSizeMD,
    fontWeight: typography.fontWeightMedium,
    color: Colors.textLink,
  },

  // Job card
  jobCard: {
    backgroundColor: Colors.cardBg,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...shadow.card,
  },
  jobCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  jobTitle: {
    fontSize: typography.fontSizeLG,
    fontWeight: typography.fontWeightBold,
    color: Colors.textPrimary,
    flex: 1,
    marginRight: spacing.sm,
  },
  jobClient: {
    fontSize: typography.fontSizeSM,
    fontWeight: typography.fontWeightRegular,
    color: Colors.textSecondary,
    marginBottom: spacing.md,
  },
  jobMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  jobMetaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: spacing.xxl,
    flex: 0.5,
  },
  metaIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  dollarIconBg: {
    backgroundColor: Colors.iconDollarBg,
  },
  locationIconBg: {
    backgroundColor: Colors.iconLocationBg,
  },
  metaIconText: {
    fontSize: 14,
  },
  metaValueText: {
    fontSize: typography.fontSizeMD,
    fontWeight: typography.fontWeightSemiBold,
    color: Colors.textPrimary,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.divider,
    marginBottom: spacing.md,
  },
  jobDateRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  clockIcon: {
    fontSize: 13,
    color: Colors.textMuted,
    marginRight: spacing.xs,
  },
  jobDateText: {
    fontSize: typography.fontSizeSM,
    fontWeight: typography.fontWeightRegular,
    color: Colors.textSecondary,
    marginLeft: spacing.md,
  },

  // Badge
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
  },
  badgeDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    marginRight: spacing.xs,
  },
  badgeText: {
    fontSize: typography.fontSizeXS + 1,
    fontWeight: typography.fontWeightSemiBold,
  },

  // FAB
  fab: {
    position: 'absolute',
    bottom: 110,
    right: spacing.lg,
    width: 56,
    height: 56,
    borderRadius: radius.full,
    backgroundColor: Colors.fabBg,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadow.fab,
  },
  fabText: {
    fontSize: 28,
    color: Colors.fabIcon,
    lineHeight: 32,
    marginTop: -2,
  },

  // Toast
  toast: {
    backgroundColor: Colors.toastBg,
    borderRadius: radius.lg,
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    marginTop: spacing.sm,
    ...shadow.card,
  },
  toastIconWrapper: {
    width: 38,
    height: 38,
    borderRadius: radius.md,
    backgroundColor: Colors.toastWifiBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  toastWifiText: {
    fontSize: 18,
    color: Colors.toastWifiIcon,
  },
  toastTitle: {
    fontSize: typography.fontSizeMD,
    fontWeight: typography.fontWeightBold,
    color: Colors.textPrimary,
    marginBottom: 1,
  },
  toastSubtitle: {
    fontSize: typography.fontSizeSM,
    fontWeight: typography.fontWeightRegular,
    color: Colors.textSecondary,
  },
});

export default homeStyles;
