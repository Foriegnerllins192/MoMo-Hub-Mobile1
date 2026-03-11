import { Platform } from 'react-native';
import Constants from 'expo-constants';

/**
 * API Configuration
 * 
 * Priority order:
 * 1. Environment variable (EXPO_PUBLIC_API_URL)
 * 2. App config extra.apiUrl
 * 3. Fallback URL (update this with your Render URL)
 */

// ⚠️ UPDATE THIS WITH YOUR RENDER BACKEND URL
const FALLBACK_API_URL = 'https://your-backend-url.onrender.com';

// Get API URL from environment or config
const getApiUrl = (): string => {
  // Check environment variable first
  if (process.env.EXPO_PUBLIC_API_URL) {
    return process.env.EXPO_PUBLIC_API_URL;
  }

  // Check app config
  if (Constants.expoConfig?.extra?.apiUrl) {
    return Constants.expoConfig.extra.apiUrl;
  }

  // For development on web, check if backend is local or remote
  if (__DEV__ && Platform.OS === 'web') {
    // Try to use localhost for local development
    // But you can override this by setting EXPO_PUBLIC_API_URL
    return 'http://localhost:5000';
  }

  // For development on mobile devices (Android/iOS)
  if (__DEV__ && Platform.OS !== 'web') {
    // Use your computer's local IP for testing on physical devices
    // Replace with your actual IP address
    return 'http://192.168.1.100:5000';
  }

  // Production fallback
  return FALLBACK_API_URL;
};

export const API_BASE_URL = getApiUrl();
export const API_URL = `${API_BASE_URL}/api`;

// API Configuration
export const API_CONFIG = {
  baseURL: API_URL,
  timeout: 15000, // 15 seconds
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // Enable credentials for session cookies
};

// Log configuration (only in development)
if (__DEV__) {
  console.log('[Config] API Base URL:', API_BASE_URL);
  console.log('[Config] API URL:', API_URL);
  console.log('[Config] Platform:', Platform.OS);
  console.log('[Config] Development mode:', __DEV__);
}

export default {
  API_BASE_URL,
  API_URL,
  API_CONFIG,
};
