import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import colors from '../assets/styles/Colors';

const SectionCard = ({ icon, title, iconColor, children, style = {} }) => {
  return (
    <View style={[styles.card, style]}>
      <View style={styles.sectionHeader}>
        {icon ? <View style={styles.iconWrapper}>
          <Image
            source={icon}
            style={styles.img}
            resizeMode='contain'
            tintColor={iconColor}
          />
        </View> : null}
        <Text style={styles.sectionTitle}>{title}</Text>
      </View>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.cardBackground,
    borderRadius: 18,
    padding: 18,
    marginBottom: 14,
    shadowColor: colors.shadowColor,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  iconWrapper: {
    marginRight: 8,
    height: 20,
    width: 20,
  },
  img: {
    width: '100%',
    height: '100%',

  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: -0.2,
  },
});

export default SectionCard;
