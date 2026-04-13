import React, { useEffect } from 'react';
import NetInfo from '@react-native-community/netinfo';
import AppNavigator from './src/views/navigations/appNavigator';
import { initDB } from './src/database/initDB';
import { syncPendingJobs } from './src/services/syncService';
import { getToken } from './src/utils/authHelper';

const App = () => {
  useEffect(() => {
    initDB();

    const unsubscribe = NetInfo.addEventListener(async (state) => {
      if (state.isConnected && state.isInternetReachable) {

        const token = await getToken(); 

        if (!token) {
          console.log('Skipping sync — user not logged in yet');
          return; 
        }

        console.log('Online + logged in — syncing...');
        syncPendingJobs();
      }
    });

    return () => unsubscribe();
  }, []);

  return <AppNavigator />;
};

export default App;
