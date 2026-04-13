import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import Colors from '../assets/styles/Colors';
import { typography, spacing } from '../assets/styles/CommonStyles';
import { Images } from '../assets/styles/Images';


const ScreenHeader = ({
  title,
  subtitle,
  onBack,
  containerStyle = {},
}) => {
  return (
    <View style={[styles.container, containerStyle]}>
      {onBack && (
        <TouchableOpacity
          onPress={onBack}
          style={styles.backButton}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          activeOpacity={0.7}
        >
          <View style={styles.imgWrapper}>
            <Image
              source={Images.backArrow}
              style={styles.img}
            />
          </View>
        </TouchableOpacity>
      )}
      <View>
        <Text style={styles.title}>{title}</Text>
        {!!subtitle && (
          <Text style={styles.subtitle}>{subtitle}</Text>
        )}
      </View>

    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    flexDirection: 'row',
    columnGap: spacing.md,
    alignItems: 'center'
  },
  imgWrapper: {
    width: 22,
    height: 22,
  },
  img: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  backButton: {
    width: 45,
    height: 45,
    borderRadius: 50,
    backgroundColor: Colors.backButtonBg,
    alignItems: 'center',
    justifyContent: 'center',
    // marginBottom: spacing.xl,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  arrowText: {
    fontSize: 18,
    color: Colors.backButtonIcon,
    fontWeight: typography.fontWeightSemiBold,
    lineHeight: 22,
  },
  title: {
    fontSize: typography.fontSizeXXL,
    fontWeight: typography.fontWeightBold,
    color: Colors.headingText,
    letterSpacing: 0.2,
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: typography.fontSizeMD,
    fontWeight: typography.fontWeightRegular,
    color: Colors.subText,
  },
});

export default ScreenHeader;