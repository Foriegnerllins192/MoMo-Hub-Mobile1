# Build Instructions for momohub Android APK

## Configuration Changes Made
✅ Changed app display name to "momohub" (this is what users see under the icon)
✅ Kept slug as "momo-hub" (matches existing EAS project)
✅ Updated package.json name to "momohub"

## Important: App Name vs Slug
- **"name": "momohub"** → This is what appears under the app icon on the phone ✅
- **"slug": "momo-hub"** → This is the Expo project identifier (internal use only)

The slug doesn't affect the displayed app name!

## Build Android APK with Expo EAS

### APK vs AAB
- **APK (Android Package)**: Can be installed directly on devices via download/QR code ✅
- **AAB (Android App Bundle)**: Only for Google Play Store, cannot be installed directly ❌

**Current Configuration**: The "preview" profile is configured to build APK files for direct installation.

### Prerequisites
1. Make sure you have EAS CLI installed:
```bash
npm install -g eas-cli
```

2. Login to your Expo account:
```bash
eas login
```

### Build Commands

#### Option 1: Build APK for Direct Installation (Recommended) ✅
```bash
cd mobile
eas build --platform android --profile preview
```

This will:
- Build an **APK file** (not AAB) that can be installed directly on Android devices
- Use the "preview" profile configured for APK builds
- Generate a downloadable APK link when complete
- Provide a QR code for easy installation
- Display "momohub" as the app name on the device

#### Option 2: Build for Production (Google Play Store)
```bash
cd mobile
eas build --platform android --profile production
```

This will:
- Build an **AAB (Android App Bundle)** for Google Play Store
- Use the "production" profile with auto-increment version
- Require Google Play Store credentials
- **Note**: AAB cannot be installed directly, only via Play Store

#### Option 3: Build for Development
```bash
cd mobile
eas build --platform android --profile development
```

This will:
- Build a development client with debugging capabilities
- Useful for testing with Expo Go features

### After Build Completes

1. **Download the APK**: 
   - EAS will provide a download link in the terminal
   - You'll also get a QR code that users can scan to download
   - The build page will show the APK download button

2. **Install on Device (3 Methods)**:
   
   **Method 1: QR Code (Easiest)**
   - Scan the QR code provided by EAS with your Android device
   - Download and install directly
   
   **Method 2: Direct Download**
   - Open the EAS build link on your Android device
   - Tap "Download" to get the APK
   - Tap the downloaded APK to install
   
   **Method 3: Transfer File**
   - Download the APK to your computer
   - Transfer to your Android device via USB/cloud
   - Enable "Install from Unknown Sources" in Android settings
   - Tap the APK file to install

3. **Verify**: The app icon should display **"momohub"** underneath

### Build Status
You can check your build status at:
```
https://expo.dev/accounts/collins-l-devs-organization/projects/momo-hub/builds
```

### Troubleshooting

**If build fails:**
- Make sure you're logged in: `eas whoami`
- Check your internet connection
- Verify your Expo account has access to the project

**If app name doesn't change:**
- Uninstall the old version first
- Clear app cache
- Rebuild with: `eas build --platform android --profile preview --clear-cache`

### Quick Build Command (Copy & Paste)
```bash
cd mobile && eas build --platform android --profile preview
```

This will build an APK with the app name "momohub" displayed under the icon.
