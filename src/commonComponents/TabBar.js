import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import Colors from '../assets/styles/Colors';
import { Images } from '../assets/styles/Images';
import { shadow, spacing, typography } from '../assets/styles/CommonStyles';

const TABS = [
  { key: 'overview', label: 'Overview', icon: Images.notes },
  { key: 'notes', label: 'Notes', icon: Images.notes },
  { key: 'video', label: 'Video', icon: Images.camera },
];

const TabBar = ({ activeTab, onTabChange, containerStyle = {} }) => (
  <View style={[Styles.tabBar, containerStyle]}>
    {TABS.map((tab) => {
      const isActive = activeTab === tab.key;
      return (
        <TouchableOpacity
          key={tab.key}
          style={[
            Styles.tabItem,
            isActive && Styles.tabItemActive,
          ]}
          onPress={() => onTabChange(tab.key)}
          activeOpacity={0.8}
        >
          <Text
            style={[
              Styles.tabIcon,
              isActive && Styles.tabIconActive,
            ]}
          >
            <View style={Styles.notesIcon}>
              <Image
                source={tab.icon}
                style={Styles.img}
                tintColor={isActive ? Colors.lightBlue : Colors.tabText}
              />
            </View>
          </Text>
          <Text
            style={[
              Styles.tabLabel,
              isActive && Styles.tabLabelActive,
            ]}
          >
            {tab.label}
          </Text>
        </TouchableOpacity>
      );
    })}
  </View>
);


const Styles = StyleSheet.create({
  tabBar: {
    flexDirection: 'row',
    backgroundColor: Colors.searchBg,
    marginHorizontal: spacing.lg,
    borderRadius: 18,
    padding: spacing.xs,

    marginBottom: spacing.lg,
    ...shadow.card,
  },
  tabItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.sm + 2,
    borderRadius: 14,
  },
  tabItemActive: {
    backgroundColor: Colors.white,
  },
  tabIcon: {
    fontSize: 13,
    marginRight: spacing.xs,
    color: Colors.tabText,
  },
  tabIconActive: {
    color: Colors.white,
  },
  tabLabel: {
    fontSize: typography.fontSizeSM,
    fontWeight: typography.fontWeightMedium,
    color: Colors.tabText,
  },
  tabLabelActive: {
    color: Colors.lightBlue,
    fontWeight: typography.fontWeightSemiBold,
  },
  notesIcon: {
    width: 18,
    height: 18,
  },
  img: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  }
});

export default TabBar;
