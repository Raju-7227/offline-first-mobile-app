import { View, Text, StyleSheet, Image } from 'react-native';
import Colors from '../assets/styles/Colors';
import { typography, spacing, radius, shadow } from '../assets/styles/CommonStyles';
import { Images } from '../assets/styles/Images';
import { useEffect, useState } from 'react';
import NetInfo from '@react-native-community/netinfo';

const BackOnlineToast = ({ containerStyle = {} }) => {
    const [visible, setVisible] = useState(false);


    useEffect(() => {
        let wasOffline = false;

        const unsubscribe = NetInfo.addEventListener((state) => {
            if (!state.isConnected) {
                wasOffline = true;
            }

            if (state.isConnected && wasOffline) {
                setVisible(true);

                setTimeout(() => {
                    setVisible(false);
                }, 3000); // ⏱ 3 sec

                wasOffline = false;
            }
        });

        return () => unsubscribe();
    }, []);

    if (!visible) return null;

    return (

        <View style={[styles.toast, containerStyle]}>
            <View style={styles.iconWrapper}>
                <View style={styles.wifiIcon} >
                    <Image
                        source={Images.wifi}
                        style={styles.img}
                    />
                </View>
                {/* <Text style={styles.wifiIcon}>📶</Text> */}
            </View>
            <View>
                <Text style={styles.title}>Back Online</Text>
                <Text style={styles.subtitle}>All changes synced</Text>
            </View>
        </View>
    );
}


const styles = StyleSheet.create({
    toast: {
        backgroundColor: Colors.toastBg,
        borderRadius: radius.lg,
        flexDirection: 'row',
        alignItems: 'center',
        padding: spacing.md,
        ...shadow.card,
    },
    iconWrapper: {
        width: 38,
        height: 38,
        borderRadius: 19,
        backgroundColor: '#E8F8EF',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: spacing.md,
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
        fontSize: 15,
        fontWeight: typography.fontWeightBold,
        color: Colors.textPrimary,
        marginBottom: 1,
    },
    subtitle: {
        fontSize: 13,
        fontWeight: typography.fontWeightRegular,
        color: Colors.textSecondary,
    },
});

export default BackOnlineToast;















// import { useEffect, useState } from 'react';
// import NetInfo from '@react-native-community/netinfo';

// const BackOnlineToast = () => {
//   const [visible, setVisible] = useState(false);

//   useEffect(() => {
//     let wasOffline = false;

//     const unsubscribe = NetInfo.addEventListener((state) => {
//       if (!state.isConnected) {
//         wasOffline = true;
//       }

//       if (state.isConnected && wasOffline) {
//         setVisible(true);

//         setTimeout(() => {
//           setVisible(false);
//         }, 3000); // ⏱ 3 sec

//         wasOffline = false;
//       }
//     });

//     return () => unsubscribe();
//   }, []);

//   if (!visible) return null;

//   return (
//     <View style={{ backgroundColor: 'green', padding: 10 }}>
//       <Text style={{ color: 'white' }}>Back Online</Text>
//     </View>
//   );
// };