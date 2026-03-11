# Fix: Authentication Failed Issue

## 🔴 Problem
Your mobile app shows "Authentication failed" because it's trying to connect to a local IP address (`http://192.168.1.100:5000`) instead of your deployed Render backend.

## ✅ Solution (Choose One Method)

### Method 1: Update Code Directly (Quickest)

1. **Open** `mobile/src/lib/api.ts`

2. **Find this line** (around line 7):
```typescript
'https://your-backend-url.onrender.com'; // ← UPDATE THIS WITH YOUR RENDER URL!
```

3. **Replace with your actual Render URL**:
```typescript
'https://momohub-backend-xyz.onrender.com'; // Your actual URL
```

4. **Save the file**

### Method 2: Use Environment Variable (Recommended)

1. **Create** `mobile/.env` file:
```bash
EXPO_PUBLIC_API_URL=https://your-backend-url.onrender.com
```

2. **Update app.json** to include the env variable:
```json
{
  "expo": {
    "extra": {
      "apiUrl": "https://your-backend-url.onrender.com"
    }
  }
}
```

## 📱 Rebuild and Install

After updating the URL, you MUST rebuild the APK:

```bash
cd mobile
eas build --platform android --profile preview
```

**Important Steps:**
1. Wait for build to complete (5-15 minutes)
2. Download the new APK
3. **Uninstall the old app** from your device
4. Install the new APK
5. Try logging in

## 🔍 How to Find Your Render Backend URL

1. Go to https://dashboard.render.com
2. Click on your backend service
3. Look for the URL at the top (e.g., `https://momohub-backend.onrender.com`)
4. Copy this URL (without `/api` at the end)

## ✅ Verify Backend is Working

Before testing the app, check if your backend is running:

**Open in browser:**
```
https://your-backend-url.onrender.com/health
```

**Expected response:**
```json
{
  "status": "OK",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "port": "10000"
}
```

If you don't see this, your backend might not be deployed correctly.

## 🧪 Test the Fix

1. Open the newly installed app
2. Enter your login credentials:
   - Email: your registered email
   - PIN: your 4-6 digit PIN
3. Tap "Unlock Dashboard"

**If it works:** You'll be redirected to the dashboard ✅

**If it still fails:** Check the troubleshooting section below

## 🔧 Troubleshooting

### Still Getting "Authentication Failed"?

**Check 1: Did you rebuild the APK?**
- The old APK still has the old URL
- You MUST build a new APK after changing the URL

**Check 2: Did you uninstall the old version?**
- Android might not update properly
- Completely uninstall, then install fresh

**Check 3: Is the URL correct?**
- Should be: `https://your-app.onrender.com` (no `/api`)
- The code adds `/api` automatically

**Check 4: Is your backend running?**
- Check the `/health` endpoint in a browser
- Check Render dashboard for errors

### Getting "Network Error"?

**Possible causes:**
- No internet connection on device
- Backend is down or sleeping (Render free tier)
- Wrong URL in configuration

**Solutions:**
- Check device internet connection
- Wake up backend by visiting the URL in browser
- Verify URL is correct

### Getting "Timeout Error"?

**Possible causes:**
- Backend is slow to respond (cold start on Render)
- Network is slow

**Solutions:**
- Wait 30 seconds and try again
- Backend might be waking up from sleep
- Check Render logs for errors

### Wrong Credentials?

**Default test account (if seeded):**
- Email: Create a new account first
- Or check your backend logs for seeded credentials

**Create new account:**
1. Tap "First time here? Set up account"
2. Enter business name, email, and PIN
3. Tap "Create Account"

## 📋 Quick Checklist

- [ ] Found Render backend URL from dashboard
- [ ] Updated URL in `mobile/src/lib/api.ts` OR created `.env` file
- [ ] Verified backend `/health` endpoint works in browser
- [ ] Rebuilt APK: `eas build -p android --profile preview`
- [ ] Uninstalled old app from device
- [ ] Installed new APK
- [ ] Tested login with correct credentials

## 🎯 Expected Behavior After Fix

**Before Fix:**
```
[API] Using API URL: http://192.168.1.100:5000/api
[API] Request: POST /auth/login
[API] Error: Network Error
```

**After Fix:**
```
[API] Using API URL: https://your-backend.onrender.com/api
[API] Request: POST /auth/login
[API] Response: 200 /auth/login
✅ Login successful!
```

## 💡 Pro Tips

1. **Keep backend awake**: Render free tier sleeps after 15 minutes of inactivity. First request might be slow.

2. **Test backend first**: Always check `/health` endpoint before testing the app.

3. **Check logs**: Look at Render backend logs if authentication still fails.

4. **Development vs Production**: 
   - Development builds use local IP
   - Production builds (EAS) use Render URL

## 🆘 Still Need Help?

If you're still having issues after following all steps:

1. **Check backend logs** on Render dashboard
2. **Verify credentials** are correct
3. **Try creating a new account** instead of logging in
4. **Check if backend database** is properly connected

## Example Working Configuration

**File: `mobile/src/lib/api.ts`**
```typescript
const RENDER_API_URL = 'https://momohub-backend.onrender.com';
```

**File: `mobile/.env`** (optional)
```
EXPO_PUBLIC_API_URL=https://momohub-backend.onrender.com
```

**Result:**
```
Production API URL: https://momohub-backend.onrender.com/api
Development API URL: http://192.168.1.100:5000/api
```

---

**Remember**: After ANY change to the API URL, you MUST rebuild the APK and reinstall it on your device!
