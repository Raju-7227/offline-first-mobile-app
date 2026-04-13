import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import colors from '../assets/styles/Colors';
import { Images } from '../assets/styles/Images';

const InternalHeader = ({
    title,
    subtitle = null,
    onBack = null,
    rightLabel = null,
    onRightPress = null,
}) => {
    return (
        <View style={styles.header}>
            <View style={styles.leftSection}>
                {onBack ? (
                    <TouchableOpacity onPress={onBack} style={styles.backButton} activeOpacity={0.7}>
                        <View style={styles.backIconImg}>
                            <Image
                                source={Images.backArrow}
                                style={styles.img}
                            />
                        </View>
                    </TouchableOpacity>
                ) : null}
                <View style={styles.titleBlock}>
                    <Text style={styles.title} numberOfLines={1}>{title}</Text>
                    {subtitle ? <Text style={styles.subtitle} numberOfLines={1}>{subtitle}</Text> : null}
                </View>
            </View>
            {rightLabel ? (
                <TouchableOpacity onPress={onRightPress} style={styles.editButton} activeOpacity={0.8}>
                    <Text style={styles.editButtonText}>{rightLabel}</Text>
                </TouchableOpacity>
            ) : null}
        </View>
    );
};

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingTop: 12,
        paddingBottom: 8,
    },
    leftSection: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    backIconImg: {
        width: 20,
        height: 20,
    },
    img: {
        width: '100%',
        height: '100%',
        resizeMode: 'contain',
    },
    backButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: colors.searchBg,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
        shadowColor: colors.shadowColor,
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.07,
        shadowRadius: 4,
        elevation: 2,
    },
    backArrow: {
        fontSize: 18,
        color: colors.textPrimary,
        fontWeight: '500',
    },
    titleBlock: {
        flex: 1,
    },
    title: {
        fontSize: 20,
        fontWeight: '700',
        color: colors.textPrimary,
        letterSpacing: -0.3,
    },
    subtitle: {
        fontSize: 13,
        color: colors.textSecondary,
        marginTop: 1,
    },
    editButton: {
        backgroundColor: colors.primary,
        borderRadius: 20,
        paddingHorizontal: 18,
        paddingVertical: 8,
    },
    editButtonText: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.white,
    },
});

export default InternalHeader;
