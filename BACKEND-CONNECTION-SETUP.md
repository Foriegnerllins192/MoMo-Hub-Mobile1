# Backend Connection Setup Guide

## Problem: Authentication Failed

Your mobile app is trying to connect to a local IP address (`http://192.168.1.100:5000`), but your backend is deployed on Render. This causes authentication to fail because the app can't reach the backend.

## Solution: Update API URL

### Step 1: Get Your Render Backend URL

1. Go to your Render dashboard: https://dashboard.render.com
2. Find your backend service
3. Copy the URL (it should look like: `https://your-app-name.onrender.com`)

### Step 2: Update Mobile App Configuration

Open the file: `mobile/src/lib/api.ts`

Find this line:
```typescript
const RENDER_API_URL = 'https://your-backend-url.onrender.com/api'; // ← UPDATE THIS!
```

Replace it with your actual Render URL:
```typescript
const RENDER_API_URL = 'https://momohub-backend.onrender.com/api'; // Example
```

**Important**: Make sure to add `/api` at the end!

### Step 3: Rebuild the Mobile App

After updating the API URL, you need to rebuild the APK:

```bash
cd mobile
eas build --platform android --profile preview
```

### Step 4: Install New APK

1. Wait for the build to complete (5-15 minutes)
2. Download the new APK
3. **Uninstall the old version** from your device
4. Install the new APK
5. Try logging in again

## How It Works

### Development Mode (`__DEV__ = true`)
- Uses local IP: `http://192.168.1.100:5000/api`
- For testing on your local network
- Requires backend running on your computer

### Production Mode (`__DEV__ = false`)
- Uses Render URL: `https://your-backend-url.onrender.com/api`
- For deployed backend
- Works from anywhere with internet

When you build with EAS (`eas build`), it creates a production build where `__DEV__ = false`, so it will use your Render URL.

## Verify Backend is Running

Before testing, make sure your backend is deployed and running on Render:

1. Open your Render backend URL in a browser
2. Add `/health` to the end: `https://your-backend-url.onrender.com/health`
3. You should see: `{"status":"OK","timestamp":"...","port":"..."}`

If you don't see this, your backend might not be deployed correctly.

## Test the Connection

After updating and rebuilding:

1. Open the app
2. Try to login with your credentials
3. Check the console logs (if using Expo Go or development build)
4. Look for: `[API] Using API URL: https://your-backend-url.onrender.com/api`

## Common Issues

### Issue 1: Still Getting "Authentication Failed"
**Solution**: Make sure you:
- Updated the RENDER_API_URL in `api.ts`
- Rebuilt the APK with `eas build`
- Uninstalled the old version before installing new one

### Issue 2: "Network Error" or "Timeout"
**Solution**: 
- Check your internet connection
- Verify backend is running on Render
- Try accessing the backend URL in a browser

### Issue 3: Backend URL Returns 404
**Solution**:
- Make sure you added `/api` at the end of the URL
- Correct: `https://your-app.onrender.com/api`
- Wrong: `https://your-app.onrender.com`

### Issue 4: CORS Errors
**Solution**: Your backend already has CORS enabled with `origin: "*"`, so this shouldn't be an issue. If you still see CORS errors, check your backend logs on Render.

## Example Configuration

If your Render backend URL is: `https://momohub-api.onrender.com`

Then your `api.ts` should have:
```typescript
const RENDER_API_URL = 'https://momohub-api.onrender.com/api';
```

## Quick Checklist

- [ ] Got Render backend URL from dashboard
- [ ] Updated `RENDER_API_URL` in `mobile/src/lib/api.ts`
- [ ] Added `/api` at the end of the URL
- [ ] Rebuilt APK with `eas build --platform android --profile preview`
- [ ] Uninstalled old version from device
- [ ] Installed new APK
- [ ] Verified backend is running (check `/health` endpoint)
- [ ] Tested login

## Need Help?

If you're still having issues:
1. Check the backend logs on Render dashboard
2. Look for error messages in the mobile app
3. Verify the backend URL is accessible in a browser
4. Make sure you're using the correct login credentials
