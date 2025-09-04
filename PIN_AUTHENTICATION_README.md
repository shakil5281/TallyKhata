# PIN Authentication System for TallyKhata

## Overview
TallyKhata now uses a PIN-based authentication system instead of email/password login. This provides a simpler and more secure way for users to access the app.

## Features

### First Time Setup
- When a user opens the app for the first time, they will see the PIN setup screen
- Users must create a 4-digit PIN and confirm it
- The PIN is securely stored using Expo SecureStore
- After setup, users are automatically logged in and redirected to the main app

### Subsequent Logins
- On subsequent app opens, users see the PIN login screen
- Users enter their 4-digit PIN to access the app
- If the PIN is correct, they are redirected to the main app
- If the PIN is incorrect, an error message is shown and they can try again

## Technical Implementation

### Files Created/Modified

#### New Files
- `src/screen/PinSetupScreen.tsx` - Screen for first-time PIN setup
- `src/screen/PinLoginScreen.tsx` - Screen for PIN-based login
- `app/pin-setup.tsx` - Route for PIN setup
- `app/pin-login.tsx` - Route for PIN login

#### Modified Files
- `src/context/AuthContext.tsx` - Updated to handle PIN authentication
- `app/_layout.tsx` - Updated to handle authentication flow
- `components/ProtectedRoute.tsx` - Simplified to work with new auth flow

#### Removed Files
- `src/screen/LoginScreen.tsx` - No longer needed

### Authentication Flow

1. **App Launch**: App checks if user has set up a PIN
2. **No PIN Setup**: Shows PIN setup screen for first-time users
3. **PIN Setup Complete**: User is authenticated and redirected to main app
4. **Subsequent Launches**: Shows PIN login screen
5. **PIN Verification**: Validates PIN and redirects to main app

### Security Features

- PINs are stored securely using Expo SecureStore
- PIN validation happens locally on the device
- No network calls for authentication
- PIN is required every time the app is opened

## Usage

### For Users
1. **First Time**: Set up a 4-digit PIN when prompted
2. **Daily Use**: Enter your PIN each time you open the app
3. **Security**: Keep your PIN private and don't share it

### For Developers
- The authentication state is managed in `AuthContext`
- Use `useAuth()` hook to access authentication state
- Check `isPinSetup` to determine if user needs PIN setup
- Check `isAuthenticated` to determine if user is logged in

## Future Enhancements

- PIN change functionality
- Biometric authentication (fingerprint/face ID)
- PIN reset options
- Multiple user support with different PINs

## Testing

To test the PIN authentication system:

1. Clear the app data or uninstall/reinstall
2. Open the app - you should see the PIN setup screen
3. Set up a PIN and confirm it
4. Close and reopen the app - you should see the PIN login screen
5. Enter your PIN to access the app

## Troubleshooting

- If you forget your PIN, you'll need to clear app data or reinstall
- Ensure `expo-secure-store` is properly installed
- Check that the authentication context is properly wrapped around your app
