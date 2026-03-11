# Authentication Flow Diagram

## ❌ Current Problem (Why Authentication Fails)

```
┌─────────────────┐
│  Mobile App     │
│  (on device)    │
└────────┬────────┘
         │
         │ Tries to connect to:
         │ http://192.168.1.100:5000/api
         │
         ▼
    ❌ FAILS ❌
    (Local IP not accessible)
         │
         │
         ▼
┌─────────────────┐
│  Backend        │
│  (on Render)    │  ← Actually here!
│  https://...    │
└─────────────────┘
```

**Problem:** App is looking for backend at local IP, but backend is on Render!

---

## ✅ After Fix (How It Should Work)

```
┌─────────────────┐
│  Mobile App     │
│  (on device)    │
└────────┬────────┘
         │
         │ Connects to:
         │ https://your-backend.onrender.com/api
         │
         ▼
    ✅ SUCCESS ✅
         │
         │
         ▼
┌─────────────────┐
│  Backend        │
│  (on Render)    │
│  Receives       │
│  request        │
└─────────────────┘
```

**Solution:** App connects directly to Render backend URL!

---

## Authentication Request Flow

### 1. User Enters Credentials
```
┌─────────────────┐
│  Login Screen   │
│                 │
│  Email: [____]  │
│  PIN:   [____]  │
│                 │
│  [Login Button] │
└─────────────────┘
```

### 2. App Sends Request
```
POST https://your-backend.onrender.com/api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "pin": "1234"
}
```

### 3. Backend Validates
```
┌─────────────────────────┐
│  Backend (Render)       │
│                         │
│  1. Check email exists  │
│  2. Validate PIN        │
│  3. Create session      │
│  4. Return user data    │
└─────────────────────────┘
```

### 4. App Receives Response
```
✅ Success Response:
{
  "id": "user-123",
  "email": "user@example.com",
  "businessName": "My Shop"
}

❌ Error Response:
{
  "message": "Invalid email or PIN"
}
```

### 5. App Stores Auth Data
```
┌─────────────────────────┐
│  Secure Storage         │
│                         │
│  Save user data         │
│  Navigate to dashboard  │
└─────────────────────────┘
```

---

## Development vs Production

### Development Mode (`npm start`)
```
Mobile App (Expo Go)
    │
    │ Uses: http://192.168.1.100:5000/api
    │
    ▼
Backend (Local Computer)
    Running on: localhost:5000
```

### Production Mode (EAS Build)
```
Mobile App (APK)
    │
    │ Uses: https://your-backend.onrender.com/api
    │
    ▼
Backend (Render)
    Running on: Render servers
```

---

## Configuration Breakdown

### File: `mobile/src/lib/api.ts`

```typescript
// This is what you need to update ↓
const RENDER_API_URL = 'https://your-backend-url.onrender.com';

// Development: Uses local IP
// Production: Uses Render URL
const API_URL = __DEV__
  ? 'http://192.168.1.100:5000/api'  // ← Dev mode
  : `${RENDER_API_URL}/api`;          // ← Production mode
```

**When you build with EAS:**
- `__DEV__` = `false`
- Uses `RENDER_API_URL`
- Connects to your Render backend ✅

---

## Network Request Example

### Successful Login Request

```
[API] Using API URL: https://momohub-backend.onrender.com/api
[API] Development mode: false
[API] Platform: android
[API] Request: POST /auth/login
[LOGIN] Making request to: /auth/login
[LOGIN] Request data: { email: "user@example.com", pin: "****" }
[API] Response: 200 /auth/login
[LOGIN] Success! User ID: user-123
✅ Navigating to dashboard
```

### Failed Login Request (Current Problem)

```
[API] Using API URL: http://192.168.1.100:5000/api
[API] Development mode: false
[API] Platform: android
[API] Request: POST /auth/login
[LOGIN] Making request to: /auth/login
[API] Error: Network Error
❌ Authentication failed
```

---

## Why This Happens

1. **During Development:**
   - You test on local network
   - Backend runs on your computer
   - App uses local IP: `192.168.1.100:5000`
   - Works fine! ✅

2. **After Deploying Backend:**
   - Backend moves to Render
   - But app still has old local IP
   - Local IP doesn't work anymore
   - Authentication fails! ❌

3. **After Updating URL:**
   - App now points to Render
   - Backend is on Render
   - Everything works! ✅

---

## The Fix in One Picture

```
BEFORE:
Mobile App → http://192.168.1.100:5000 → ❌ Nothing there
                                          
Backend on Render → https://xyz.onrender.com → 😢 Lonely

AFTER:
Mobile App → https://xyz.onrender.com → ✅ Backend!
                                        
Backend on Render → https://xyz.onrender.com → 😊 Connected!
```

---

## Checklist

- [ ] Backend deployed on Render
- [ ] Got Render URL from dashboard
- [ ] Updated `RENDER_API_URL` in `api.ts`
- [ ] Rebuilt APK with EAS
- [ ] Uninstalled old app
- [ ] Installed new APK
- [ ] Tested login
- [ ] ✅ SUCCESS!
