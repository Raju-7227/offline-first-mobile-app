import { open } from 'react-native-quick-sqlite';

let _db = null;

const getDB = () => {
  if (!_db) {
    try {
      _db = open({ name: 'jobApp.db' });
      console.log('✅ DB opened');
    } catch (error) {
      console.error('❌ Failed to open DB:', error);
      throw error;
    }
  }
  return _db;
};

export default getDB;