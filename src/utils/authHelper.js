import * as Keychain from 'react-native-keychain';
export const checkUserLoggedIn = async () => {
  const token = await getToken();
  return !!token;
};



export const getToken = async () => {
  const credentials = await Keychain.getGenericPassword();

  if (credentials) {
    return credentials.password; // ✅ your token
  }

  return null;
};

export const removeToken = async () => {
  try {
    const result = await Keychain.resetGenericPassword();

    if (result) {
      console.log('Token removed successfully');
    } else {
      console.log('No token found to remove');
    }
  } catch (error) {
    console.error('Error removing token:', error);
  }
};