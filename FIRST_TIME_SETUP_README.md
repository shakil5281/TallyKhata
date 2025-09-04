# First Time Setup Flow

## Overview
The app now includes a comprehensive first-time setup flow that guides new users through:
1. **Welcome & Name Input** - User enters their full name
2. **Business Information** - User provides business name
3. **Profile Picture** - User can take a photo or choose from gallery (optional)
4. **PIN Setup** - User creates a 4-digit PIN for app security

## Flow Logic

### First Time Users
- App checks `first_time_setup_completed` flag in SecureStore
- If not completed, shows `FirstTimeSetupScreen`
- After completing setup, flag is set to `true`

### Returning Users (No PIN)
- If first-time setup is completed but no PIN exists
- Shows `PinSetupScreen` directly

### Returning Users (With PIN)
- If PIN exists but user not authenticated
- Shows `PinLoginScreen` for PIN verification

### Authenticated Users
- If user is authenticated with valid PIN
- Shows main app dashboard

## Database Integration
- User profile information (name, business name, profile image) is stored in the `user_profile` table
- Profile image URI is stored as a string in the `profile_image` column
- PIN is stored securely in `expo-secure-store`

## Files Modified
- `src/context/AuthContext.tsx` - Added first-time setup tracking
- `app/_layout.tsx` - Updated routing logic for first-time setup
- `src/screen/FirstTimeSetupScreen.tsx` - New first-time setup screen
- `app/first-time-setup.tsx` - Route for first-time setup

## Features
- **Step-by-step wizard** with progress indicators
- **Photo capture** using device camera
- **Gallery selection** for existing photos
- **Skip option** for profile picture
- **Form validation** for required fields
- **Smooth navigation** between steps
- **Data persistence** to local database

## Security
- PIN is stored securely using `expo-secure-store`
- Profile data is stored locally in SQLite database
- No sensitive data is transmitted externally

## User Experience
- Clean, modern UI with consistent styling
- Responsive design for different screen sizes
- Clear progress indication
- Intuitive navigation with back/forward buttons
- Error handling with user-friendly messages
