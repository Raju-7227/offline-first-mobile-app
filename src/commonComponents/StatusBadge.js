import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import Colors from '../assets/styles/Colors';
import { typography, spacing, radius } from '../assets/styles/CommonStyles';
import { Images } from '../assets/styles/Images';

const BADGE_CONFIG = {
  active: {
    bg: Colors.badgeActiveBg,
    text: Colors.badgeActiveText,
    dot: Colors.badgeActiveDot,
  },
  pending: {
    bg: Colors.badgePendingBg,
    text: Colors.badgePendingText,
    dot: Colors.badgePendingDot,
  },
  completed: {
    bg: Colors.badgeCompletedBg,
    text: Colors.badgeCompletedText,
    dot: Colors.badgeCompletedDot,
  },
};

const StatusBadge = ({ status }) => {
  const config = BADGE_CONFIG[status] || BADGE_CONFIG['Pending'];

  return (
    <View style={[styles.badge, { backgroundColor: config.bg }]}>
      <View style={styles.dot}>
        <Image
          source={Images.dot}
          style={styles.img}
          tintColor={config.dot}
        />
      </View>
      <Text style={[styles.label, { color: config.text }]}>{status}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
  },
  dot: {
    width: 10,
    height: 10,
    marginRight: spacing.sm,
  },
  label: {
    fontSize: 12,
    fontWeight: typography.fontWeightSemiBold,
    textTransform: 'capitalize',
    includeFontPadding: false,
  },
  img: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
});

export default StatusBadge;
