import React, { createContext, useContext, useState, useEffect } from 'react';
import * as SecureStore from 'expo-secure-store';
import { setUserPin, verifyUserPin, checkPinExists, isProfileComplete } from '../lib/db';

// Simple user type for local authentication
interface LocalUser {
  id: string;
  name: string;
  email: string;
  photo?: string;
}

interface AuthContextType {
  user: LocalUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  isPinSetup: boolean;
  isFirstTimeSetup: boolean;
  signInWithPin: (pin: string) => Promise<void>;
  setupPin: (pin: string) => Promise<void>;
  signOut: () => Promise<void>;
  refreshUser: () => Promise<void>;
  completeFirstTimeSetup: () => Promise<void>;
  forcePinLogin: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<LocalUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isPinSetup, setIsPinSetup] = useState(false);
  const [isFirstTimeSetup, setIsFirstTimeSetup] = useState(true);

  useEffect(() => {
    checkAuthState();
  }, []);

  const checkAuthState = async () => {
    try {
      setIsLoading(true);
      const storedUser = await SecureStore.getItemAsync('user');
      
      console.log('🔍 Auth State Check:', {
        storedUser: !!storedUser,
        isFirstTimeSetup: true // Default value
      });
      
      // Check if profile is complete (has name, business name, and profile image)
      const profileComplete = await isProfileComplete();
      console.log('🔍 Profile completeness check result:', { profileComplete });
      
      // Check PIN from database
      const pinExists = await checkPinExists();
      setIsPinSetup(pinExists);
      
      console.log('🔍 PIN Check result:', { pinExists });

      // Set first time setup based on profile completeness, not just the flag
      const shouldShowFirstTimeSetup = !profileComplete;
      setIsFirstTimeSetup(shouldShowFirstTimeSetup);
      console.log('🔍 First time setup decision:', { shouldShowFirstTimeSetup });

      // If profile is complete and user session exists, restore it
      if (profileComplete && storedUser) {
        setUser(JSON.parse(storedUser));
        console.log('🔍 User session restored - authenticated');
      } else if (profileComplete && !storedUser) {
        console.log('🔍 Profile complete but no user session - needs PIN login');
        setUser(null); // Ensure user is null to trigger PIN login
      } else {
        console.log('🔍 Profile incomplete - needs first time setup');
        setUser(null); // Ensure user is null
      }
    } catch (error) {
      console.error('❌ Error checking auth state:', error);
      // Set default states on error
      setIsFirstTimeSetup(true);
      setIsPinSetup(false);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };



  const signInWithPin = async (pin: string) => {
    try {
      setIsLoading(true);
      
      // Verify PIN from database
      const isValid = await verifyUserPin(pin);
      
      if (!isValid) {
        throw new Error('Invalid PIN');
      }
      
      // PIN is valid, restore user session
      const storedUser = await SecureStore.getItemAsync('user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      } else {
        throw new Error('User session not found');
      }
    } catch (error) {
      console.error('PIN sign-in error:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const setupPin = async (pin: string) => {
    try {
      setIsLoading(true);
      
      // Store the PIN in database
      const success = await setUserPin(pin);
      if (!success) {
        throw new Error('Failed to save PIN to database');
      }
      
      setIsPinSetup(true);
      
      // Create a default user if none exists
      if (!user) {
        const defaultUser: LocalUser = {
          id: 'local-user-' + Date.now(),
          name: 'Local User',
          email: 'user@tallykhata.com',
          photo: undefined,
        };
        
        setUser(defaultUser);
        await SecureStore.setItemAsync('user', JSON.stringify(defaultUser));
      }
    } catch (error) {
      console.error('PIN setup error:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const completeFirstTimeSetup = async () => {
    try {
      // No need to set flag in SecureStore since we check database directly
      // The profile completeness check will determine if setup is done
      setIsFirstTimeSetup(false);
      
      // Create a default user if none exists
      if (!user) {
        const defaultUser: LocalUser = {
          id: 'local-user-' + Date.now(),
          name: 'Local User',
          email: 'user@tallykhata.com',
          photo: undefined,
        };
        
        setUser(defaultUser);
        await SecureStore.setItemAsync('user', JSON.stringify(defaultUser));
      }
    } catch (error) {
      console.error('Error completing first time setup:', error);
      throw error;
    }
  };

  const signOut = async () => {
    try {
      setIsLoading(true);
      setUser(null);
      setIsPinSetup(false);
      await SecureStore.deleteItemAsync('user');
    } catch (error) {
      console.error('Sign-out error:', error);
      // Even if there's an error, clear local data
      setUser(null);
      setIsPinSetup(false);
      await SecureStore.deleteItemAsync('user');
    } finally {
      setIsLoading(false);
    }
  };

  // Force PIN login by clearing user session (for testing)
  const forcePinLogin = async () => {
    try {
      setUser(null);
      await SecureStore.deleteItemAsync('user');
      console.log('🔍 User session cleared - PIN login required');
    } catch (error) {
      console.error('Error forcing PIN login:', error);
    }
  };

  const refreshUser = async () => {
    try {
      const storedUser = await SecureStore.getItemAsync('user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error('Error refreshing user:', error);
    }
  };

  const value: AuthContextType = {
    user,
    isLoading,
    isAuthenticated: !!user,
    isPinSetup,
    isFirstTimeSetup,
    signInWithPin,
    setupPin,
    signOut,
    refreshUser,
    completeFirstTimeSetup,
    forcePinLogin,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
