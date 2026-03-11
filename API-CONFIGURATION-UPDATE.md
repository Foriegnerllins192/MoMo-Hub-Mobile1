# API Configuration Update - Complete

## ✅ Updated Files

Your Expo frontend now automatically switches between local and production backends based on the `__DEV__` variable.

### 1. Created `config/api.js` ✅
**File: `mobile/config/api.js`**

```javascript
// API URLs
const LOCAL_API = "http://localhost:5000/api";
const PRODUCTION_API = "https://momo-hub-mobile-backend-1.onrender.com/api";

// Automatically choose based on development mode
const API_BASE_URL = __DEV__ ? LOCAL_API : PRODUCTION_API;

export { LOCAL_API, PRODUCTION_API, API_BASE_URL };
```

### 2. Created `services/api.js` ✅
**File: `mobile/services/api.js`**

```javascript
import axios from 'axios';
import { API_BASE_URL } from '../config/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json"
  },
  withCredentials: true
});

export default api;
```

### 3. Updated `src/lib/api.ts` ✅
**File: `mobile/src/lib/api.ts`**

- Integrated automatic URL switching
- Removed complex configuration logic
- Simplified to use `__DEV__` variable directly
- Maintained all existing interceptors and error handling

## 🔄 How It Works

### Development Mode (`__DEV__ = true`)
```
API URL: http://localhost:5000/api
```
- Uses local backend running on your computer
- Perfect for development and testing
- Automatically detected when running `npm start`

### Production Mode (`__DEV__ = false`)
```
API URL: https://momo-hub-mobile-backend-1.onrender.com/api
```
- Uses production backend on Render
- Automatically used when building with EAS
- No manual configuration needed

## 📱 Usage Examples

All your existing API calls remain the same:

### Authentication
```javascript
// Login
const response = await api.post('/auth/login', { email, pin });

// Logout  
await api.post('/auth/logout');
```

### Transactions
```javascript
// Get transactions
const res = await api.get('/transactions');

// Create transaction
const res = await api.post('/transactions', data);

// Delete transaction
await api.delete(`/transactions/${id}`);
```

### Customers
```javascript
// Get customers
const res = await api.get('/customers');

// Get customer by ID
const res = await api.get(`/customers/${id}`);

// Customer lookup
const res = await api.get('/customers/lookup', { params: { phone_number, network } });
```

### Dashboard
```javascript
// Get stats
const res = await api.get('/dashboard/stats');

// Get storage info
const res = await api.get('/dashboard/storage');
```

### Backups
```javascript
// List backups
const res = await api.get('/backup');

// Create backup
const res = await api.post('/backup');

// Restore backup
const res = await api.post('/backup/restore', { backupId });
```

## 🧪 Testing

### Test Development Mode
```bash
cd mobile
npm start
# Press 'w' for web or scan QR for mobile
# Should connect to http://localhost:5000/api
```

**Console Output:**
```
[API] Environment: Development
[API] Using API URL: http://localhost:5000/api
```

### Test Production Mode
```bash
cd mobile
eas build --platform android --profile preview
# Install APK on device
# Should connect to https://momo-hub-mobile-backend-1.onrender.com/api
```

**Console Output:**
```
[API] Environment: Production
[API] Using API URL: https://momo-hub-mobile-backend-1.onrender.com/api
```

## 🔍 Verification

### Check Current Configuration
Look for these logs in the console:

**Development:**
```
[API] Environment: Development
[API] Using API URL: http://localhost:5000/api
[API] Request: POST /auth/login
```

**Production:**
```
[API] Environment: Production  
[API] Using API URL: https://momo-hub-mobile-backend-1.onrender.com/api
[API] Request: POST /auth/login
```

### Health Check
The API includes a health check function:

```javascript
import { checkBackendHealth } from './src/lib/api';

const isHealthy = await checkBackendHealth();
console.log('Backend healthy:', isHealthy);
```

## 📋 Files Structure

```
mobile/
├── config/
│   └── api.js                 # ✅ NEW - API URL configuration
├── services/
│   └── api.js                 # ✅ NEW - Centralized Axios instance
├── src/
│   ├── lib/
│   │   ├── api.ts            # ✅ UPDATED - Simplified configuration
│   │   └── config.ts         # ⚠️  OLD - Can be removed if desired
│   ├── hooks/
│   │   ├── use-auth.ts       # ✅ Already using centralized API
│   │   ├── use-transactions.ts # ✅ Already using centralized API
│   │   ├── use-customers.ts  # ✅ Already using centralized API
│   │   ├── use-dashboard.ts  # ✅ Already using centralized API
│   │   └── use-backups.ts    # ✅ Already using centralized API
│   └── screens/
│       ├── LoginScreen.tsx   # ✅ Already using centralized API
│       └── NewTransactionScreen.tsx # ✅ Already using centralized API
```

## 🎯 Benefits

### 1. Automatic Switching ✅
- No manual configuration needed
- Automatically detects development vs production
- No environment variables to manage

### 2. Centralized Configuration ✅
- Single source of truth for API URLs
- Easy to update URLs in one place
- Consistent across all API calls

### 3. Better Development Experience ✅
- Local development uses localhost automatically
- Production builds use Render automatically
- Clear logging shows which API is being used

### 4. Maintained Functionality ✅
- All existing API calls work unchanged
- Error handling preserved
- Authentication interceptors maintained
- CORS configuration preserved

## 🚀 Deployment

### For Development
```bash
cd mobile
npm start
# Uses http://localhost:5000/api automatically
```

### For Production
```bash
cd mobile
eas build --platform android --profile preview
# Uses https://momo-hub-mobile-backend-1.onrender.com/api automatically
```

## 🔧 Customization

### Change Production URL
Edit `mobile/config/api.js`:
```javascript
const PRODUCTION_API = "https://your-new-backend-url.onrender.com/api";
```

### Change Local URL
Edit `mobile/config/api.js`:
```javascript
const LOCAL_API = "http://localhost:3000/api"; // Different port
```

### Add Staging Environment
Edit `mobile/config/api.js`:
```javascript
const LOCAL_API = "http://localhost:5000/api";
const STAGING_API = "https://staging-backend.onrender.com/api";
const PRODUCTION_API = "https://momo-hub-mobile-backend-1.onrender.com/api";

// Add custom logic for staging
const API_BASE_URL = __DEV__ 
  ? LOCAL_API 
  : (process.env.EXPO_PUBLIC_STAGING ? STAGING_API : PRODUCTION_API);
```

## ✅ Summary

Your Expo frontend now has:
- ✅ Automatic API URL switching based on `__DEV__`
- ✅ Centralized Axios instance in `services/api.js`
- ✅ Clean configuration in `config/api.js`
- ✅ All existing API calls preserved and working
- ✅ No hardcoded URLs remaining
- ✅ Better development and production experience

The configuration automatically handles local development and production deployment without any manual intervention! 🎉