# Quick Start: Build APK for Direct Installation

## ✅ Configuration Complete
Your EAS build is now configured to generate APK files that can be installed directly on Android devices.

## Build Command
```bash
cd mobile
eas build --platform android --profile preview
```

## What You'll Get
After the build completes (5-15 minutes), you'll receive:

1. ✅ **Downloadable APK file**
2. ✅ **QR Code** for easy installation
3. ✅ **Direct install link**
4. ✅ App displays as "momohub" on device

## Installation Methods

### Method 1: QR Code (Recommended)
1. Run the build command
2. Wait for build to complete
3. Scan the QR code with your Android device
4. Download and install

### Method 2: Direct Link
1. Open the build link on your Android device
2. Tap "Download APK"
3. Install the downloaded file

### Method 3: Manual Transfer
1. Download APK from build page
2. Transfer to Android device
3. Enable "Install from Unknown Sources"
4. Install the APK

## Build Configuration (eas.json)
```json
{
  "build": {
    "preview": {
      "distribution": "internal",
      "android": {
        "buildType": "apk"  // ← This generates APK instead of AAB
      }
    }
  }
}
```

## App Configuration (app.json)
```json
{
  "expo": {
    "name": "momohub",      // ← App name shown under icon
    "slug": "momo-hub",
    "android": {
      "package": "com.collinsldevsorganization.momohub"
    }
  }
}
```

## Troubleshooting

**Build fails?**
- Check: `eas whoami` (make sure you're logged in)
- Try: `eas build --platform android --profile preview --clear-cache`

**APK won't install?**
- Enable "Install from Unknown Sources" in Android settings
- Uninstall old version first
- Check device has enough storage

**Wrong app name?**
- Uninstall old version completely
- Install new APK
- App name is set to "momohub" in app.json

## Monitor Build
```
https://expo.dev/accounts/collins-l-devs-organization/projects/momo-hub/builds
```

## Next Steps
1. Run the build command
2. Wait for completion
3. Share the QR code or download link with users
4. Users can install directly without Google Play Store

---

**Note**: This APK is for direct installation. For Google Play Store, use the "production" profile which builds AAB files.
