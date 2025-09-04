import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Alert } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useRouter } from 'expo-router';

export const PinLoginScreen: React.FC = () => {
  const [pin, setPin] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { signInWithPin } = useAuth();
  const router = useRouter();

  const handlePinInput = (digit: string) => {
    if (pin.length < 4) {
      setPin(prev => prev + digit);
    }
  };

  const handleDelete = () => {
    setPin(prev => prev.slice(0, -1));
  };

  const handleLogin = async () => {
    if (pin.length !== 4) {
      Alert.alert('Error', 'Please enter a 4-digit PIN');
      return;
    }

    try {
      setIsLoading(true);
      await signInWithPin(pin);
      router.replace('/');
    } catch (error) {
      Alert.alert('Error', 'Invalid PIN. Please try again.');
      setPin('');
    } finally {
      setIsLoading(false);
    }
  };

  const renderPinDisplay = () => {
    const maxLength = 4;
    
    return (
      <View style={styles.pinDisplay}>
        {Array.from({ length: maxLength }).map((_, index) => (
          <View
            key={index}
            style={[
              styles.pinDot,
              index < pin.length ? styles.pinDotFilled : styles.pinDotEmpty
            ]}
          />
        ))}
      </View>
    );
  };

  const renderKeypad = () => {
    const digits = [
      ['1', '2', '3'],
      ['4', '5', '6'],
      ['7', '8', '9'],
      ['', '0', 'del']
    ];

    return (
      <View style={styles.keypad}>
        {digits.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.keypadRow}>
            {row.map((digit, colIndex) => (
              <TouchableOpacity
                key={`${rowIndex}-${colIndex}`}
                style={[
                  styles.keypadButton,
                  digit === 'del' && styles.deleteButton,
                  digit === '' && styles.emptyButton
                ]}
                onPress={() => {
                  if (digit === 'del') {
                    handleDelete();
                  } else if (digit !== '') {
                    handlePinInput(digit);
                  }
                }}
                disabled={digit === ''}
              >
                <Text style={[
                  styles.keypadButtonText,
                  digit === 'del' && styles.deleteButtonText
                ]}>
                  {digit === 'del' ? '⌫' : digit}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        ))}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>🔐 Welcome Back</Text>
          <Text style={styles.subtitle}>
            Enter your 4-digit PIN to access TallyKhata
          </Text>
        </View>

        {renderPinDisplay()}

        <View style={styles.actionContainer}>
          <TouchableOpacity
            style={[styles.loginButton, pin.length !== 4 && styles.loginButtonDisabled]}
            onPress={handleLogin}
            disabled={pin.length !== 4 || isLoading}
          >
            <Text style={styles.loginButtonText}>
              {isLoading ? 'Verifying...' : 'Unlock App →'}
            </Text>
          </TouchableOpacity>
        </View>

        {renderKeypad()}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  content: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 40,
  },
  header: {
    alignItems: 'center',
    marginTop: 60,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 16,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: '#666666',
    textAlign: 'center',
    lineHeight: 26,
    paddingHorizontal: 20,
  },
  pinDisplay: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 50,
    gap: 24,
  },
  pinDot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 3,
  },
  pinDotEmpty: {
    borderColor: '#d1d5db',
    backgroundColor: 'transparent',
  },
  pinDotFilled: {
    borderColor: '#fe4c24',
    backgroundColor: '#fe4c24',
    shadowColor: '#fe4c24',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  actionContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  loginButton: {
    backgroundColor: '#fe4c24',
    paddingHorizontal: 48,
    paddingVertical: 18,
    borderRadius: 12,
    elevation: 4,
    shadowColor: '#fe4c24',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    minWidth: 160,
    alignItems: 'center',
  },
  loginButtonDisabled: {
    backgroundColor: '#d1d5db',
    elevation: 0,
    shadowOpacity: 0,
  },
  loginButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
  },
  keypad: {
    marginBottom: 40,
  },
  keypadRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 24,
    gap: 24,
  },
  keypadButton: {
    width: 75,
    height: 75,
    borderRadius: 37.5,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    borderWidth: 1,
    borderColor: '#f1f3f4',
  },
  deleteButton: {
    backgroundColor: '#ef4444',
    borderColor: '#ef4444',
  },
  emptyButton: {
    backgroundColor: 'transparent',
    elevation: 0,
    shadowOpacity: 0,
    borderWidth: 0,
  },
  keypadButtonText: {
    fontSize: 26,
    fontWeight: '600',
    color: '#374151',
  },
  deleteButtonText: {
    color: '#ffffff',
    fontSize: 22,
  },
});

export default PinLoginScreen;
