import { Platform } from 'react-native';
import axios, { AxiosError } from 'axios';
import { authStorage } from './auth-storage';

// API Configuration - Automatically switches between local and production
const LOCAL_API = "http://localhost:5000/api";
const PRODUCTION_API = "https://momo-hub-mobile-backend-1.onrender.com/api";

// Use __DEV__ to automatically choose the correct API URL
const API_BASE_URL = __DEV__ ? LOCAL_API : PRODUCTION_API;

console.log('[API] Environment:', __DEV__ ? 'Development' : 'Production');
console.log('[API] Using API URL:', API_BASE_URL);

// Create centralized Axios instance
export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000, // Increased to 30 seconds for slow networks
  headers: {
    "Content-Type": "application/json"
  },
  withCredentials: true // Enable credentials for CORS
});

// Request interceptor - Add auth headers and logging
api.interceptors.request.use(
  async (config) => {
    try {
      const authData = await authStorage.getAuthData();
      if (authData && config.headers) {
        config.headers['X-User-Id'] = authData.id;
      }
      
      console.log('[API] Request:', config.method?.toUpperCase(), config.url);
      console.log('[API] Base URL:', config.baseURL);
      
      return config;
    } catch (error) {
      console.error('[API] Request interceptor error:', error);
      return config;
    }
  },
  (error) => {
    console.error('[API] Request error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor - Handle errors and auth
api.interceptors.response.use(
  (response) => {
    console.log('[API] Response:', response.status, response.config.url);
    return response;
  },
  async (error: AxiosError) => {
    console.error('[API] Error:', error.message);
    
    if (error.response) {
      // Server responded with error status
      console.error('[API] Error response:', {
        status: error.response.status,
        data: error.response.data,
        url: error.config?.url,
      });
    } else if (error.request) {
      // Request was made but no response received
      console.error('[API] No response received:', {
        url: error.config?.url,
        message: error.message,
      });
      
      // Network error - likely connection refused or timeout
      if (error.message === 'Network Error' || error.code === 'ERR_NETWORK') {
        console.error('[API] Network Error - Check if backend is running and accessible');
        console.error('[API] Trying to connect to:', API_BASE_URL);
      }
    } else {
      // Something else happened
      console.error('[API] Request setup error:', error.message);
    }
    
    // Handle 401 Unauthorized
    if (error.response?.status === 401) {
      console.log('[API] Unauthorized - Clearing auth data');
      await authStorage.clearAuthData();
      
      if (Platform.OS === 'web') {
        window.location.href = '/login';
      }
    }
    
    return Promise.reject(error);
  }
);

// Helper function to handle API errors
export const handleApiError = (error: unknown): string => {
  if (axios.isAxiosError(error)) {
    if (error.code === 'ECONNABORTED') {
      // Timeout error
      return 'Request timed out. Please check your internet connection and try again.';
    } else if (error.response) {
      // Server responded with error
      const message = error.response.data?.message || error.message;
      return message;
    } else if (error.request) {
      // No response received - network error
      if (error.message.includes('timeout')) {
        return 'Request timed out. Please check your internet connection and try again.';
      } else if (error.message === 'Network Error' || error.code === 'ERR_NETWORK') {
        return 'Unable to connect to server. Please check if the backend is running.';
      } else {
        return 'Unable to connect to server. Please check your internet connection.';
      }
    } else {
      // Request setup error
      return 'An error occurred while making the request.';
    }
  }
  
  return 'An unexpected error occurred.';
};

// Helper function to check if backend is reachable
export const checkBackendHealth = async (): Promise<boolean> => {
  try {
    const response = await api.get('/health', { timeout: 5000 });
    console.log('[API] Backend health check:', response.data);
    return response.status === 200;
  } catch (error) {
    console.error('[API] Backend health check failed:', error);
    return false;
  }
};

export default api;