import { View, Text, TouchableOpacity, StatusBar, Image } from 'react-native';
import styles from './styles';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Images } from '../../../assets/styles/Images';
import { useEffect } from 'react';
import { checkUserLoggedIn } from '../../../utils/authHelper';


const AuthGateScreen = ({ navigation }) => {
    const handleCreateAccount = () => {
        navigation?.replace('SignUp');
    };

    const handleSignIn = () => {
        navigation?.replace('SignIn');
    };

    useEffect(() => {
        const checkAuth = async () => {
            const isLoggedIn = await checkUserLoggedIn();

            if (isLoggedIn) {
                navigation.replace('Home');
            }
        };

        checkAuth();
    }, []);



    return (
        <View style={styles.main}>
            <StatusBar hidden />
            <SafeAreaView style={styles.safeArea}>
                <View style={styles.container}>
                    <View style={styles.topSection}>
                        <View style={styles.logoImg}>
                            <Image
                                source={Images.logo}
                                style={styles.img}
                            />
                        </View>
                        <Text style={styles.appName}>CJM</Text>
                        <Text style={styles.appSubtitle}>Contractor Job Management</Text>
                    </View>
                    <View style={styles.bottomSection}>
                        <TouchableOpacity
                            style={styles.createAccountButton}
                            onPress={handleCreateAccount}
                            activeOpacity={0.85}
                        >
                            <Text style={styles.createAccountText}>Create Account</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={styles.signInButton}
                            onPress={handleSignIn}
                            activeOpacity={0.85}
                        >
                            <Text style={styles.signInText}>Sign In</Text>
                        </TouchableOpacity>
                        <Text style={styles.termsText}>
                            By continuing, you agree to CJM's{' '}
                            Terms of Service
                            {'\n'}and Privacy Policy
                        </Text>
                    </View>
                </View>
            </SafeAreaView>
        </View>
    );
};

export default AuthGateScreen;