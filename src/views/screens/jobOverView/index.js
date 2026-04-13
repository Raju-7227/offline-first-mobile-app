import React, { useState, useCallback, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StatusBar,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import NetInfo from '@react-native-community/netinfo';

import Header from '../../../commonComponents/InternalHeader';
import TabBar from '../../../commonComponents/TabBar';
import colors from '../../../assets/styles/Colors';
import styles from './styles';
import OverViewTab from './tab/OverViewTab';
import NotesTab from './tab/NotesTab';
import VideoTab from './tab/VideoTab';

import { getJobById } from '../../../database/jobService';
import { getJobDetails } from '../../../services/jobDetailServices';


const TABS = [
  { key: 'overview', label: 'Overview', icon: '📄' },
  { key: 'notes', label: 'Notes', icon: '📋' },
  { key: 'video', label: 'Video', icon: '🎥' },
];


const normalise = (raw = {}) => ({
  id: raw.id,
  title: raw.title ?? 'Untitled Job',
  client: raw.client_name ?? '—',
  location: raw.city ?? '—',
  budget: raw.budget ? `$${raw.budget}` : '—',
  startDate: raw.start_date ?? '—',
  status: raw.job_status ?? 'pending',
  description: raw.description ?? '',
  serverId: raw.server_id ?? null,
});


const JobOverviewScreen = ({ navigation, route }) => {
  const localId = route?.params?.job?.id;

  const [job, setJob] = useState(() => normalise(route?.params?.job ?? {}));
  const [activeTab, setActiveTab] = useState('overview');
  const [syncing, setSyncing] = useState(false);

  const fetchingRef = useRef(false);

  const loadFromLocal = useCallback(() => {
    if (!localId) return;
    try {
      const fresh = getJobById(localId);
      if (fresh) {
        setJob(normalise(fresh));
        console.log(`📦 [JobOverview] Loaded from SQLite — localId=${localId}`);
      }
    } catch (err) {
      console.error('❌ [JobOverview] loadFromLocal error:', err);
    }
  }, [localId]);


  const fetchFromServer = useCallback(async () => {
    if (!localId) return;
    if (fetchingRef.current) {
      console.log('⏭️  [JobOverview] fetchFromServer skipped — already in flight');
      return;
    }

    fetchingRef.current = true;
    setSyncing(true);

    try {
      const localRow = getJobById(localId);
      const serverId = localRow?.server_id ?? null;

      const updated = await getJobDetails(localId, serverId);

      if (updated) {
        setJob(normalise(updated));
        console.log(`✅ [JobOverview] UI updated with merged data — localId=${localId}`);
      }
    } catch (err) {
      console.warn('[JobOverview] fetchFromServer error (local data shown):', err?.message);
    } finally {
      fetchingRef.current = false;
      setSyncing(false);
    }
  }, [localId]);


  useFocusEffect(
    useCallback(() => {
      loadFromLocal();  
      fetchFromServer();  
    }, [loadFromLocal, fetchFromServer]),
  );


  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      if (state.isConnected && state.isInternetReachable !== false) {
        console.log('🌐 [JobOverview] Network restored — fetching fresh data...');
        fetchFromServer();
      }
    });
    return () => unsubscribe();
  }, [fetchFromServer]);


  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.headerContainer}>
        <StatusBar barStyle="dark-content" backgroundColor={colors.background} />

        <Header
          title={job.title}
          subtitle={job.client}
          onBack={() => navigation?.goBack?.()}
          rightLabel="Edit"
          onRightPress={() =>
            navigation?.navigate('CreateJob', {
              // Always pass the freshest local row to the Edit screen
              job: getJobById(localId),
            })
          }
        />

        {syncing && (
          <View style={localStyles.syncRow}>
            <ActivityIndicator size="small" color={colors.primary} />
            <Text style={localStyles.syncText}>Syncing with server...</Text>
          </View>
        )}

        <View style={{ marginTop: 20 }}>
          <TabBar
            tabs={TABS}
            activeTab={activeTab}
            onTabChange={setActiveTab}
          />
        </View>
      </View>

      {activeTab === 'overview' && (
        <OverViewTab job={job} />
      )}
      {activeTab === 'notes' && (
        <NotesTab jobId={job.id} jobServerId={job.serverId} />
      )}
      {activeTab === 'video' && (
        <VideoTab jobId={job.id} jobServerId={job.serverId} />
      )}
    </SafeAreaView>
  );
};


const localStyles = StyleSheet.create({
  syncRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 5,
    marginTop: 2,
  },
  syncText: {
    fontSize: 12,
    color: colors.textSecondary ?? '#6B7280',
  },
});

export default JobOverviewScreen;