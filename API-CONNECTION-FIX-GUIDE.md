# API Connection Fix Guide

## ✅ Problem Fixed

Your Expo app was trying to connect to `http://localhost:5000` which causes:
- ❌ `ERR_CONNECTION_REFUSED` on web browsers
- ❌ `Network Error` on mobile devices
- ❌ `AxiosError: Network Error` in the app

## 🔧 What Was Fixed

### 1. Created Centralized API Configuration
**File: `mobile/src/lib/config.ts`**
- Centralized API URL management
- Environment variable support
- Platform-specific configuration
- Development vs Production handling

### 2. Updated API Client
**File: `mobile/src/lib/api.ts`**
- Uses centralized configuration
- Enhanced error handling
- Better error messages
- Network error detection
- Health check function

### 3. Improved Login Error Handling
**File: `mobile/src/screens/LoginScreen.tsx`**
- Better error messages
- Network error detection
- User-friendly alerts

### 4. Added Environment Configuration
**Files:**
- `.env` - Environment variables
- `.env.example` - Template
- `app.json` - App configuration with API URL

## 📝 Configuration Steps

### Step 1: Update Your Backend URL

Choose ONE of these methods:

#### Method A: Update .env file (Recommended)
Edit `mobile/.env`:
```env
EXPO_PUBLIC_API_URL=https://your-backend-url.onrender.com
```

#### Method B: Update app.json
Edit `mobile/app.json`:
```json
{
  "expo": {
    "extra": {
      "apiUrl": "https://your-backend-url.onrender.com"
    }
  }
}
```

#### Method C: Update config.ts directly
Edit `mobile/src/lib/config.ts`:
```typescript
const FALLBACK_API_URL = 'https://your-backend-url.onrender.com';
```

### Step 2: Get Your Render Backend URL

1. Go to https://dashboard.render.com
2. Click on your backend service
3. Copy the URL (e.g., `https://momohub-backend.onrender.com`)
4. Use this URL in Step 1

### Step 3: Test the Connection

#### For Web Development:
```bash
cd mobile
npm start
# Press 'w' to open in web browser
```

#### For Mobile Development:
```bash
cd mobile
npm start
# Scan QR code with Expo Go app
```

#### For Production Build:
```bash
cd mobile
eas build --platform android --profile preview
```

## 🧪 Testing

### Test 1: Check Backend Health
Open in browser:
```
https://your-backend-url.onrender.com/health
```

Expected response:
```json
{
  "status": "OK",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "port": "10000"
}
```

### Test 2: Check API Configuration
Look for these logs in the console:
```
[Config] API Base URL: https://your-backend-url.onrender.com
[Config] API URL: https://your-backend-url.onrender.com/api
[API] Initializing with URL: https://your-backend-url.onrender.com/api
```

### Test 3: Try Login
1. Open the app
2. Enter credentials
3. Check console for:
```
[LOGIN] Making request to: /auth/login
[API] Request: POST /auth/login
[API] Response: 200 /auth/login
[LOGIN] Success! User ID: xxx
```

## 🔍 Troubleshooting

### Error: "Unable to connect to server"

**Possible causes:**
1. Backend is not running on Render
2. Wrong URL in configuration
3. No internet connection

**Solutions:**
1. Check backend health endpoint in browser
2. Verify URL in `.env` or `app.json`
3. Check device internet connection

### Error: "ERR_CONNECTION_REFUSED"

**Cause:** App is still trying to use localhost

**Solutions:**
1. Make sure you updated the URL in `.env` or `app.json`
2. Restart the Expo development server
3. Clear cache: `expo start --clear`

### Error: "Network Error" on mobile device

**Possible causes:**
1. Using localhost URL (doesn't work on mobile)
2. Backend not accessible from mobile network
3. CORS issues

**Solutions:**
1. Update to use Render URL (not localhost)
2. Verify backend is publicly accessible
3. Check backend CORS configuration (already fixed)

### Error: "Invalid credentials" but credentials are correct

**Possible causes:**
1. Backend database not seeded
2. Wrong email/PIN combination

**Solutions:**
1. Create a new account first
2. Check backend logs for errors
3. Verify database is connected

## 📋 Configuration Priority

The app checks for API URL in this order:

1. **Environment Variable** (`EXPO_PUBLIC_API_URL` in `.env`)
2. **App Config** (`extra.apiUrl` in `app.json`)
3. **Fallback** (hardcoded in `config.ts`)

## 🎯 Expected Behavior

### Development Mode (Web)
```
API URL: http://localhost:5000/api
```
- Uses localhost for local backend testing
- Override with EXPO_PUBLIC_API_URL if needed

### Development Mode (Mobile)
```
API URL: http://192.168.1.100:5000/api
```
- Uses local network IP for testing on device
- Override with EXPO_PUBLIC_API_URL if needed

### Production Mode (EAS Build)
```
API URL: https://your-backend-url.onrender.com/api
```
- Uses Render URL from configuration
- Works from anywhere with internet

## ✅ Verification Checklist

- [ ] Backend deployed and running on Render
- [ ] Backend `/health` endpoint accessible
- [ ] Updated API URL in `.env` or `app.json`
- [ ] Restarted Expo development server
- [ ] Tested login on web
- [ ] Tested login on mobile (if applicable)
- [ ] No "Network Error" or "Connection Refused" errors
- [ ] Login successful with valid credentials

## 🚀 Quick Fix Commands

```bash
# 1. Update .env file with your Render URL
echo "EXPO_PUBLIC_API_URL=https://your-backend-url.onrender.com" > mobile/.env

# 2. Restart Expo with cache clear
cd mobile
expo start --clear

# 3. Test on web
# Press 'w' in the terminal

# 4. Build for production
eas build --platform android --profile preview
```

## 📱 For Production Deployment

After updating the configuration:

1. **Rebuild the app:**
```bash
cd mobile
eas build --platform android --profile preview
```

2. **Wait for build** (5-15 minutes)

3. **Install new APK:**
   - Uninstall old version
   - Install new APK
   - Test login

## 🆘 Still Having Issues?

1. **Check backend logs** on Render dashboard
2. **Verify CORS** is enabled (already done)
3. **Test backend** directly in browser
4. **Check console logs** for detailed error messages
5. **Try creating new account** instead of logging in

## 📚 Files Modified

- ✅ `mobile/src/lib/config.ts` - New centralized configuration
- ✅ `mobile/src/lib/api.ts` - Updated with better error handling
- ✅ `mobile/src/screens/LoginScreen.tsx` - Improved error messages
- ✅ `mobile/.env` - Environment variables
- ✅ `mobile/.env.example` - Template
- ✅ `mobile/app.json` - Added API URL configuration

## 🎉 Success Indicators

When everything is working, you'll see:
- ✅ No "Network Error" messages
- ✅ No "Connection Refused" errors
- ✅ Successful login with valid credentials
- ✅ Console shows correct API URL
- ✅ App navigates to dashboard after login
