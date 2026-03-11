import axios from 'axios';
import { Platform } from 'react-native';
import { API_BASE_URL } from '../config/api';

// Create centralized Axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json"
  },
  withCredentials: true // Enable credentials for session cookies
});

// Request interceptor - Add auth headers and logging
api.interceptors.request.use(
  async (config) => {
    try {
      // Add auth token if available (you can import authStorage here if needed)
      // const authData = await authStorage.getAuthData();
      // if (authData && config.headers) {
      //   config.headers['X-User-Id'] = authData.id;
      // }
      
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

// Response interceptor - Handle errors and logging
api.interceptors.response.use(
  (response) => {
    console.log('[API] Response:', response.status, response.config.url);
    return response;
  },
  async (error) => {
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
      // Clear auth data here if needed
      
      if (Platform.OS === 'web') {
        window.location.href = '/login';
      }
    }
    
    return Promise.reject(error);
  }
);

// Helper function to handle API errors
export const handleApiError = (error) => {
  if (axios.isAxiosError(error)) {
    if (error.response) {
      // Server responded with error
      const message = error.response.data?.message || error.message;
      return message;
    } else if (error.request) {
      // No response received
      return 'Unable to connect to server. Please check your internet connection.';
    } else {
      // Request setup error
      return 'An error occurred while making the request.';
    }
  }
  
  return 'An unexpected error occurred.';
};

// Helper function to check if backend is reachable
export const checkBackendHealth = async () => {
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