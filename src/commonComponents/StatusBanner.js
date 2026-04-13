import { View, Text, StyleSheet, Image } from 'react-native';
import colors from '../assets/styles/Colors';
import { Images } from '../assets/styles/Images';

const StatusBanner = ({ title, subtitle }) => {
    return (
        <View style={styles.banner}>
            <View style={styles.iconCircle}>
                <View style={styles.wifiIcon}>
                    <Image
                        source={Images.wifi}
                        style={styles.img} />
                </View>
            </View>
            <View>
                <Text style={styles.title}>{title}</Text>
                <Text style={styles.subtitle}>{subtitle}</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    banner: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.cardBackground,
        borderRadius: 16,
        // marginHorizontal: 20,
        marginBottom: 16,
        padding: 14,
        gap: 12,
        shadowColor: colors.shadowColor,
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 6,
        elevation: 1,
    },
    iconCircle: {
        width: 38,
        height: 38,
        borderRadius: 19,
        backgroundColor: '#E8F5E9',
        alignItems: 'center',
        justifyContent: 'center',
    },
    wifiIcon: {
        height: 20,
        width: 20,
    },
    img: {
        width: '100%',
        height: '100%',
        resizeMode: 'contain',
    },
    title: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.textPrimary,
    },
    subtitle: {
        fontSize: 13,
        color: colors.textSecondary,
        marginTop: 2,
    },
});

export default StatusBanner;
