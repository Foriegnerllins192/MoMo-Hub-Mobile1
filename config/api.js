// API Configuration
// Automatically switches between local and production backends

// API URLs
const LOCAL_API = "http://localhost:5000/api";
const PRODUCTION_API = "https://momo-hub-mobile-backend-1.onrender.com/api";

// Automatically choose based on development mode
const API_BASE_URL = __DEV__ ? LOCAL_API : PRODUCTION_API;

// Log which API is being used
console.log('[API Config] Environment:', __DEV__ ? 'Development' : 'Production');
console.log('[API Config] Using API URL:', API_BASE_URL);

export {
  LOCAL_API,
  PRODUCTION_API,
  API_BASE_URL
};

export default {
  LOCAL_API,
  PRODUCTION_API,
  API_BASE_URL
};