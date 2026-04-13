import React, { useState, useCallback, useEffect } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    Image,
    StyleSheet,
    ActivityIndicator,
    Alert,
    ScrollView,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import NetInfo from '@react-native-community/netinfo';
import { launchImageLibrary } from 'react-native-image-picker';
import { Images } from '../../../../assets/styles/Images';
import Colors from '../../../../assets/styles/Colors';
import { createVideoLocal, getVideosByJobId } from '../../../../services/videoService';
import { syncPendingJobs } from '../../../../services/syncService';
import BackOnlineToast from '../../../../commonComponents/BackOnlineToast';
import { spacing } from '../../../../assets/styles/CommonStyles';


const SYNC_BADGE = {
    pending: { label: '🕐 Pending upload', color: '#d97706' },
    synced: { label: '✅ Uploaded', color: '#16a34a' },
    failed: { label: '❌ Upload failed', color: '#dc2626' },
};


const VideoTab = ({ jobId, jobServerId }) => {
    const [videos, setVideos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState(false);


    const loadVideos = useCallback(() => {
        try {
            if (!jobId) return;
            const data = getVideosByJobId(jobId);
            setVideos(data);
        } catch (err) {
            console.error('❌ loadVideos error:', err);
        } finally {
            setLoading(false);
        }
    }, [jobId]);


    const trySyncing = useCallback(async () => {
        try {
            const state = await NetInfo.fetch();
            if (state.isConnected && state.isInternetReachable !== false) {
                await syncPendingJobs();
                loadVideos();
            }
        } catch (err) {
            console.error('❌ trySyncing error (VideoTab):', err);
        }
    }, [loadVideos]);


    useFocusEffect(
        useCallback(() => {
            loadVideos();
            trySyncing();
        }, [loadVideos, trySyncing]),
    );

    useEffect(() => {
        const unsubscribe = NetInfo.addEventListener((state) => {
            if (state.isConnected && state.isInternetReachable !== false) {
                console.log('🌐 VideoTab — back online, syncing...');
                syncPendingJobs().then(loadVideos).catch(console.error);
            }
        });
        return () => unsubscribe();
    }, [loadVideos]);


    const handleBrowse = async () => {
        try {
            const result = await launchImageLibrary({
                mediaType: 'video',
                quality: 1,
            });

            if (result.didCancel || !result.assets?.length) return;

            const asset = result.assets[0];
            setUploading(true);

            createVideoLocal(
                jobId,
                asset.uri,
                asset.type ?? 'video/mp4',
                asset.fileName ?? 'site_video.mp4',
            );

            loadVideos();

            const net = await NetInfo.fetch();
            if (net.isConnected && net.isInternetReachable !== false) {
                await syncPendingJobs();
                loadVideos();
            } else {
                Alert.alert(
                    'Saved Offline',
                    'Video saved locally. It will be uploaded automatically when you are back online.',
                );
            }
        } catch (err) {
            console.error('❌ handleBrowse error:', err);
            Alert.alert('Error', 'Could not select video. Please try again.');
        } finally {
            setUploading(false);
        }
    };


    if (loading) {
        return (
            <View style={styles.centered}>
                <ActivityIndicator size="small" color={Colors.primary} />
            </View>
        );
    }

    return (
        <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
        >
            <View style={styles.uploadCard}>
                <View style={styles.uploadIconWrapper}>
                    <View style={styles.uploadImage}>
                        <Image source={Images.upload} style={styles.img} />
                    </View>
                </View>
                <Text style={styles.uploadTitle}>Upload Site Video</Text>
                <Text style={styles.uploadSubtitle}>
                    {jobServerId
                        ? 'Select a video from your device'
                        : 'Video will be saved and uploaded once the job is synced'}
                </Text>
                <TouchableOpacity
                    style={[styles.browseButton, uploading && styles.browseButtonDisabled]}
                    onPress={handleBrowse}
                    activeOpacity={0.85}
                    disabled={uploading}
                >
                    {uploading
                        ? <ActivityIndicator size="small" color={Colors.white} />
                        : <Text style={styles.browseButtonText}>Browse Files</Text>
                    }
                </TouchableOpacity>
            </View>

            {videos.length === 0 ? (
                <View style={styles.emptyCard}>
                    <View style={styles.cameraImage}>
                        <Image source={Images.cameraImg} style={styles.img} />
                    </View>
                    <Text style={styles.emptyText}>No videos uploaded yet</Text>
                </View>
            ) : (
                videos.map((video) => {
                    const badge = SYNC_BADGE[video.sync_status] ?? SYNC_BADGE.pending;
                    return (
                        <View key={video.id.toString()} style={styles.videoItem}>
                            <Text style={styles.videoName} numberOfLines={1}>
                                {video.file_name ?? 'site_video.mp4'}
                            </Text>
                            <Text style={[styles.videoBadge, { color: badge.color }]}>
                                {badge.label}
                            </Text>
                        </View>
                    );
                })
            )}
            <BackOnlineToast containerStyle={{ marginTop: spacing.sm }} />

        </ScrollView>
    );
};

const styles = StyleSheet.create({
    scrollContent: {
        paddingHorizontal: 20,
        paddingBottom: 30,
        paddingTop: 4,
    },
    centered: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingTop: 60,
    },

    uploadCard: {
        backgroundColor: Colors.cardBackground,
        borderRadius: 20,
        padding: 24,
        alignItems: 'center',
        marginBottom: 16,
        borderWidth: 1.5,
        borderColor: Colors.borderLight ?? '#e5e7eb',
    },
    uploadIconWrapper: {
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: Colors.iconLocationBg ?? '#eff6ff',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 12,
    },
    uploadImage: {
        width: 32,
        height: 32,
        justifyContent: 'center',
        alignItems: 'center',
    },
    img: {
        width: '100%',
        height: '100%',
        resizeMode: 'contain',
    },
    uploadTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: Colors.textPrimary,
        marginBottom: 4,
    },
    uploadSubtitle: {
        fontSize: 13,
        color: Colors.textSecondary,
        textAlign: 'center',
        marginBottom: 16,
    },
    browseButton: {
        backgroundColor: Colors.primary,
        borderRadius: 30,
        paddingVertical: 12,
        paddingHorizontal: 32,
        alignItems: 'center',
        justifyContent: 'center',
        minWidth: 140,
    },
    browseButtonDisabled: {
        opacity: 0.6,
    },
    browseButtonText: {
        fontSize: 15,
        fontWeight: '600',
        color: Colors.white ?? '#fff',
    },

    videoItem: {
        backgroundColor: Colors.cardBackground,
        borderRadius: 14,
        padding: 16,
        marginBottom: 10,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 6,
        elevation: 1,
    },
    videoName: {
        flex: 1,
        fontSize: 14,
        color: Colors.textPrimary,
        fontWeight: '500',
        marginRight: 10,
    },
    videoBadge: {
        fontSize: 12,
        fontWeight: '500',
    },

    emptyCard: {
        alignItems: 'center',
        paddingVertical: 30,
        gap: 10,
        backgroundColor: Colors.white,
        borderRadius: 14
    },
    cameraImage: {
        width: 56,
        height: 56,
        justifyContent: 'center',
        alignItems: 'center',
        opacity: 0.4,
    },
    emptyText: {
        fontSize: 14,
        color: Colors.textSecondary,
    },
});

export default VideoTab;