import React, { useEffect, useState, useCallback } from 'react';
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    StatusBar,
    RefreshControl,
    ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import NetInfo from '@react-native-community/netinfo';

import Colors from '../../../assets/styles/Colors';
import homeStyles from '../../../assets/styles/HomeStyles';
import { spacing } from '../../../assets/styles/CommonStyles';
import JobCard from '../../../commonComponents/JobCard';
import SearchBar from '../../../commonComponents/SearchBar';
import BackOnlineToast from '../../../commonComponents/BackOnlineToast';

import { getAllJobs } from '../../../database/jobService';
import { getProfileLocal, saveProfileLocal } from '../../../services/profileServices';
import { syncPendingJobs } from '../../../services/syncService';
import { getMyProfile } from '../../../api/authApi';

const HomeScreen = ({ navigation }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [syncing, setSyncing] = useState(false);
    const [profile, setProfile] = useState(null);


    const loadJobs = useCallback(() => {
        try {
            const data = getAllJobs();
            setJobs(data);
        } catch (error) {
            console.error('❌ loadJobs error:', error);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, []);


    const loadProfile = useCallback(async () => {
        const cached = getProfileLocal();
        if (cached) {
            setProfile(cached);
            console.log('📦 Profile loaded from local DB');
        }

        try {
            const response = await getMyProfile();
            const serverProfile = response?.data?.data ?? response?.data ?? null;

            if (serverProfile) {
                saveProfileLocal(serverProfile);
                setProfile(serverProfile);
                console.log('✅ Profile refreshed from server and cached');
            }
        } catch (error) {
            console.log(
                '⚠️  Could not refresh profile (showing cached):',
                error?.response?.data ?? error?.message,
            );
        }
    }, []);

    const trySyncing = useCallback(async () => {
        try {
            const state = await NetInfo.fetch();
            if (state.isConnected && state.isInternetReachable !== false) {
                setSyncing(true);
                await syncPendingJobs();
                loadJobs();
            }
        } catch (error) {
            console.error('trySyncing error:', error);
        } finally {
            setSyncing(false);
        }
    }, [loadJobs]);


    useFocusEffect(
        useCallback(() => {
            loadJobs();
            loadProfile();
            trySyncing();
        }, [loadJobs, loadProfile, trySyncing]),
    );


    useEffect(() => {
        const unsubscribe = NetInfo.addEventListener((state) => {
            if (state.isConnected && state.isInternetReachable !== false) {
                console.log('🌐 Back online — syncing...');
                trySyncing();
                loadProfile(); // also refresh profile when connection restores
            }
        });
        return () => unsubscribe();
    }, [trySyncing, loadProfile]);


    const onRefresh = useCallback(() => {
        setRefreshing(true);
        loadProfile();
        trySyncing().finally(loadJobs);
    }, [loadJobs, loadProfile, trySyncing]);

    const filteredJobs = jobs.filter(
        (job) =>
            job.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            job.client_name?.toLowerCase().includes(searchQuery.toLowerCase()),
    );

    const handleJobPress = (job) => navigation?.navigate('JobOverview', { job });
    const handleAddJob = () => navigation?.navigate('CreateJob');


    const profileName = profile?.name ?? '';
    const avatarInitial = profileName.charAt(0).toUpperCase() || '';


    const renderEmpty = () => (
        <View style={localStyles.emptyContainer}>
            <Text style={localStyles.emptyIcon}>📋</Text>
            <Text style={localStyles.emptyTitle}>No Jobs Yet</Text>
            <Text style={localStyles.emptySubtitle}>
                Tap the + button to create your first job
            </Text>
        </View>
    );


    if (loading) {
        return (
            <SafeAreaView style={homeStyles.container}>
                <View style={localStyles.loadingContainer}>
                    <ActivityIndicator size="large" color={Colors.primary} />
                    <Text style={localStyles.loadingText}>Loading jobs...</Text>
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={homeStyles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={Colors.screenBg} />
            {syncing && (
                <View style={localStyles.syncBanner}>
                    <ActivityIndicator size="small" color={Colors.primary} />
                    <Text style={localStyles.syncBannerText}>Syncing with server...</Text>
                </View>
            )}

            <ScrollView
                contentContainerStyle={homeStyles.scrollContent}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                        colors={[Colors.primary]}
                        tintColor={Colors.primary}
                    />
                }
            >
                <View style={homeStyles.mainHeader}>
                    <View style={homeStyles.header}>
                        <View>
                            <Text style={homeStyles.welcomeText}>Welcome back,</Text>
                            <Text style={homeStyles.nameText}>{profileName || 'User'}</Text>
                        </View>
                        <View style={homeStyles.avatar}>
                            <Text style={homeStyles.avatarText}>{avatarInitial}</Text>
                        </View>
                    </View>

                    <SearchBar
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                        placeholder="Search jobs or clients..."
                    />
                </View>
                <View style={homeStyles.sectionRow}>
                    <Text style={homeStyles.sectionTitle}>
                        Your Jobs ({filteredJobs.length})
                    </Text>
                </View>
                {filteredJobs.length === 0
                    ? renderEmpty()
                    : filteredJobs.map((job) => (
                        <TouchableOpacity
                            key={job.id.toString()}
                            onPress={() => handleJobPress(job)}
                            activeOpacity={0.85}
                        >
                            <JobCard
                                job={{
                                    id: job.id,
                                    title: job.title,
                                    client: job.client_name,
                                    location: job.city,
                                    amount: job.budget ? `$${job.budget}` : '—',
                                    startDate: job.start_date,
                                    status: job.job_status,
                                    syncStatus: job.status,
                                }}
                                onPress={() => handleJobPress(job)}
                            />
                        </TouchableOpacity>
                    ))
                }

                <BackOnlineToast containerStyle={{ marginTop: spacing.sm }} />
            </ScrollView>
            <TouchableOpacity
                style={homeStyles.fab}
                onPress={handleAddJob}
                activeOpacity={0.85}
            >
                <Text style={homeStyles.fabText}>+</Text>
            </TouchableOpacity>
        </SafeAreaView>
    );
};

const localStyles = {
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 12,
    },
    loadingText: {
        fontSize: 14,
        color: Colors.textSecondary,
    },
    emptyContainer: {
        alignItems: 'center',
        paddingVertical: 60,
        gap: 8,
    },
    emptyIcon: { fontSize: 48 },
    emptyTitle: { fontSize: 18, fontWeight: '600', color: Colors.textPrimary },
    emptySubtitle: {
        fontSize: 14,
        color: Colors.textSecondary,
        textAlign: 'center',
        paddingHorizontal: 40,
    },
    syncBanner: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        paddingVertical: 4,
        backgroundColor: Colors.screenBg ?? '#f5f5f5',
    },
    syncBannerText: {
        fontSize: 12,
        color: Colors.textSecondary,
    },
};

export default HomeScreen;