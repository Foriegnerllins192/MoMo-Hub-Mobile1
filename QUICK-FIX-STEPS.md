# 🚀 Quick Fix: Authentication Failed - 3 Simple Steps

## Step 1: Get Your Render Backend URL

1. Go to: https://dashboard.render.com
2. Click on your backend service
3. Copy the URL (looks like: `https://something.onrender.com`)

**Example:** `https://momohub-backend-abc123.onrender.com`

---

## Step 2: Update Mobile App Configuration

Open this file: **`mobile/src/lib/api.ts`**

Find line 7 (around there):
```typescript
'https://your-backend-url.onrender.com'; // ← UPDATE THIS WITH YOUR RENDER URL!
```

Replace with YOUR actual Render URL:
```typescript
'https://momohub-backend-abc123.onrender.com'; // ← Your actual URL here
```

**⚠️ Important:** 
- Do NOT add `/api` at the end
- Just the base URL
- The code adds `/api` automatically

---

## Step 3: Rebuild and Reinstall App

### 3a. Rebuild APK
```bash
cd mobile
eas build --platform android --profile preview
```

Wait 5-15 minutes for build to complete.

### 3b. Install New APK
1. Download the new APK from the build link
2. **UNINSTALL the old app** from your device first
3. Install the new APK
4. Open the app and try logging in

---

## ✅ Verify It's Working

**Before you rebuild**, test your backend:

Open in browser:
```
https://your-backend-url.onrender.com/health
```

Should see:
```json
{"status":"OK","timestamp":"...","port":"..."}
```

If you see this, your backend is working! ✅

---

## 🎯 That's It!

After these 3 steps, your authentication should work.

**Login with:**
- Your registered email
- Your PIN (4-6 digits)

**Or create a new account:**
- Tap "First time here? Set up account"
- Enter business name, email, and PIN

---

## ❌ Still Not Working?

### Check 1: Did you rebuild the APK?
The old APK still has the old URL. You MUST build a new one.

### Check 2: Did you uninstall the old app?
Android might not update properly. Uninstall completely first.

### Check 3: Is your backend URL correct?
- Should be: `https://your-app.onrender.com`
- NOT: `https://your-app.onrender.com/api`
- NOT: `http://192.168.1.100:5000`

### Check 4: Is your backend running?
Visit the `/health` endpoint in a browser to check.

---

## 📝 Summary

**Problem:** App tries to connect to local IP instead of Render
**Solution:** Update API URL in `api.ts` and rebuild APK
**Result:** App connects to your deployed backend on Render

**Files Changed:**
- ✅ `mobile/src/lib/api.ts` (updated RENDER_API_URL)

**Next Steps:**
1. Update the URL
2. Rebuild with EAS
3. Reinstall on device
4. Login successfully! 🎉
