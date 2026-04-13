import React from 'react';
import { Text, StyleSheet, Image } from 'react-native';
import Colors from '../assets/styles/Colors';
import { Images } from '../assets/styles/Images';

export const EmailIcon = () => (
  <View style={styles.iconContainer}>
    <Image
      source={Images.email}
      style={styles.iconImage}
    />
  </View>
);


export const PasswordIcon = () => (
  <Text style={styles.icon}>🔒</Text>
);

export const PersonIcon = () => (
  <Text style={styles.icon}>👤</Text>
);

const styles = StyleSheet.create({
  icon: {
    fontSize: 16,
    color: Colors.inputIcon,
  },
  iconImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  iconContainer: {
    width: 40,
    height: 40,
  },
});