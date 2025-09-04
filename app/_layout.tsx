import React, { useState, useEffect, useCallback } from 'react';
import { Stack } from 'expo-router';
import { PaperProvider } from 'react-native-paper';
import { StatusBar as RNStatusBar, Platform } from 'react-native';
import '../global.css';

import { ThemeProvider, useTheme } from '~/context/ThemeContext';
import { AuthProvider, useAuth } from '~/context/AuthContext';
import SplashScreen from '../components/SplashScreen';
import { ToastProvider } from '~/context/ToastContext';
import { initDB, initializeDefaultProfile } from '~/lib/db';

export default function RootLayout() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ThemeProvider>
  );
}

function AppContent() {
  const { theme } = useTheme();
  const { isAuthenticated, isPinSetup, isFirstTimeSetup, isLoading: authLoading } = useAuth();
  const [isInitializing, setIsInitializing] = useState(true);

  // Set StatusBar immediately
  useEffect(() => {
    if (Platform.OS === 'android') {
      RNStatusBar.setBackgroundColor(theme.custom.colors.primary, true);
      RNStatusBar.setBarStyle('light-content', true);
    }
  }, [theme.custom.colors.primary]);

  // Memoize the callback to prevent infinite re-renders
  const handleAnimationComplete = useCallback(() => {
    setIsInitializing(false);
  }, []);

  useEffect(() => {
    // Initialize app only once on startup
    let isMounted = true;

    const initializeApp = async () => {
      try {
        // Initialize database and profile
        await initDB();
        await initializeDefaultProfile();

        // Don't set isInitializing to false here - let the SplashScreen handle it
        // The SplashScreen will call onAnimationComplete when ready
      } catch (error) {
        console.error('App initialization error:', error);
        if (isMounted) {
          setIsInitializing(false);
        }
      }
    };

    initializeApp();

    return () => {
      isMounted = false;
    };
  }, []); // Empty dependency array ensures this runs only once

  if (isInitializing || authLoading) {
    return (
      <PaperProvider theme={theme}>
        <RNStatusBar
          barStyle="light-content"
          backgroundColor={theme.custom.colors.primary}
          translucent={false}
        />
        <ToastProvider>
          <SplashScreen
            onAnimationComplete={handleAnimationComplete}
            showProgress={true}
            duration={1200}
          />
        </ToastProvider>
      </PaperProvider>
    );
  }

  // Check authentication state - prioritize first-time setup
  console.log('🔍 Routing Decision:', {
    isFirstTimeSetup,
    isAuthenticated,
    isPinSetup,
    reason: isFirstTimeSetup ? 'Profile incomplete (missing name/business/photo)' : 
            !isAuthenticated && !isPinSetup ? 'No PIN set' :
            !isAuthenticated && isPinSetup ? 'PIN exists but not authenticated' :
            'Fully authenticated',
    pageReload: '✅ Page reload detected - checking database state'
  });
  
  if (isFirstTimeSetup) {
    console.log('🔍 Showing First Time Setup Screen - Profile incomplete');
    // First time user - show first time setup
    return (
      <PaperProvider theme={theme}>
        <RNStatusBar
          barStyle="light-content"
          backgroundColor={theme.custom.colors.primary}
          translucent={false}
        />
        <ToastProvider>
          <Stack
            screenOptions={{
              headerShown: false,
              animation: 'slide_from_right',
              animationDuration: 300,
              animationTypeForReplace: 'push',
              gestureEnabled: true,
              gestureDirection: 'horizontal',
              contentStyle: { backgroundColor: 'transparent' },
              presentation: 'transparentModal',
            }}>
            <Stack.Screen name="first-time-setup" />
          </Stack>
        </ToastProvider>
      </PaperProvider>
    );
  } else if (!isAuthenticated) {
    if (!isPinSetup) {
      console.log('🔍 Showing PIN Setup Screen');
      // User has completed first time setup but no PIN - show PIN setup
      return (
        <PaperProvider theme={theme}>
          <RNStatusBar
            barStyle="light-content"
            backgroundColor={theme.custom.colors.primary}
            translucent={false}
          />
          <ToastProvider>
            <Stack
              screenOptions={{
                headerShown: false,
                animation: 'slide_from_right',
                animationDuration: 300,
                animationTypeForReplace: 'push',
                gestureEnabled: true,
                gestureDirection: 'horizontal',
                contentStyle: { backgroundColor: 'transparent' },
                presentation: 'transparentModal',
              }}>
              <Stack.Screen name="pin-setup" />
            </Stack>
          </ToastProvider>
        </PaperProvider>
      );
    } else {
      console.log('🔍 Showing PIN Login Screen');
      // User has PIN setup but not authenticated - show PIN login
      return (
        <PaperProvider theme={theme}>
          <RNStatusBar
            barStyle="light-content"
            backgroundColor={theme.custom.colors.primary}
            translucent={false}
          />
          <ToastProvider>
            <Stack
              screenOptions={{
                headerShown: false,
                animation: 'slide_from_right',
                animationDuration: 300,
                animationTypeForReplace: 'push',
                gestureEnabled: true,
                gestureDirection: 'horizontal',
                contentStyle: { backgroundColor: 'transparent' },
                presentation: 'transparentModal',
              }}>
              <Stack.Screen name="pin-login" />
            </Stack>
          </ToastProvider>
        </PaperProvider>
      );
    }
  }

  console.log('🔍 Showing Main App (Home)');
  return (
    <PaperProvider theme={theme}>
      <RNStatusBar
        barStyle="light-content"
        backgroundColor={theme.custom.colors.primary}
        translucent={false}
      />
      <ToastProvider>
        <Stack
          screenOptions={{
            headerShown: false,
            animation: 'slide_from_right',
            animationDuration: 300,
            animationTypeForReplace: 'push',
            gestureEnabled: true,
            gestureDirection: 'horizontal',
            contentStyle: { backgroundColor: 'transparent' },
            presentation: 'transparentModal',
          }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="add-customer/index" />
          <Stack.Screen name="add-transaction/index" />
          <Stack.Screen name="customers-list/index" />
          <Stack.Screen name="profile-edit/index" />
          <Stack.Screen name="transaction/[id]" />
          <Stack.Screen name="customer-edit/[id]" />
          <Stack.Screen name="app-info" />
          <Stack.Screen name="first-time-setup" />
          <Stack.Screen name="pin-setup" />
          <Stack.Screen name="pin-login" />
        </Stack>
      </ToastProvider>
    </PaperProvider>
  );
}
