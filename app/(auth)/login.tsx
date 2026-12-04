// 1.1 IMPORT SECTION
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  ScrollView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { supabase } from '@/lib/supabase';
import SecureVaultDemo from '@/asset/SecureVaultDemo';
import CloudHealthScreen from '@/components/CloudHealthScreen';

export default function LoginScreen() {
  // 1.2 STATE DECLARATION
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [callsign, setCallsign] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);
  const [loading, setLoading] = useState(false);
  const [activeDemo, setActiveDemo] = useState<'none' | 'codelab1' | 'codelab2'>('none');

  // 1.3 CORE AUTHENTICATION ENGINE (CODELAB 3 CHALLENGE)
  const handleAuth = async () => {
    // 2.1 SANITIZE INPUTS & VALIDATION
    const cleanEmail = email.trim();
    const cleanPassword = password.trim();
    const cleanCallsign = callsign.trim();

    if (!cleanEmail || !cleanPassword) {
      Alert.alert('Hold on, Operative!', 'Please provide both an email and password to proceed.');
      return;
    }

    if (isRegistering && !cleanCallsign) {
      Alert.alert('Identity Missing', 'Every operative in the field needs a tactical callsign!');
      return;
    }

    setLoading(true);
    try {
      if (isRegistering) {
        // 2.2 SIGN UP: RECRUIT NEW OPERATIVE (WITH METADATA)
        const { error } = await supabase.auth.signUp({
          email: cleanEmail,
          password: cleanPassword,
          options: {
            data: {
              callsign: cleanCallsign,
              role: 'hero',
            },
          },
        });

        if (error) {
          Alert.alert('Recruitment Denied', error.message);
        } else {
          Alert.alert('Enlistment Successful!', 'Credentials registered. Switch to Sign In to enter HQ!');
          setIsRegistering(false);
          setPassword('');
        }
      } else {
        // 2.3 SIGN IN: AUTHENTICATE RETURNING HERO
        const { error } = await supabase.auth.signInWithPassword({
          email: cleanEmail,
          password: cleanPassword,
        });

        if (error) {
          Alert.alert('Access Denied', error.message);
        } else {
          router.replace('/');
        }
      }
    } catch (err: any) {
      Alert.alert('System Malfunction', 'Unable to establish communication with HQ.');
      console.error('Auth Exception:', err);
    } finally {
      setLoading(false);
    }
  };

  // Demo Switcher Renders
  if (activeDemo === 'codelab1') {
    return (
      <SafeAreaView style={styles.screenContainer}>
        <TouchableOpacity style={styles.backButton} onPress={() => setActiveDemo('none')}>
          <Text style={styles.backButtonText}>← Kembali ke Form Login</Text>
        </TouchableOpacity>
        <ScrollView>
          <SecureVaultDemo />
        </ScrollView>
      </SafeAreaView>
    );
  }

  if (activeDemo === 'codelab2') {
    return (
      <SafeAreaView style={styles.screenContainer}>
        <TouchableOpacity style={styles.backButton} onPress={() => setActiveDemo('none')}>
          <Text style={styles.backButtonText}>← Kembali ke Form Login</Text>
        </TouchableOpacity>
        <CloudHealthScreen />
      </SafeAreaView>
    );
  }

  // 1.4 MAIN UI RENDER
  return (
    <SafeAreaView style={styles.screenContainer}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.cardWrapper}>

          <View style={styles.headerArea}>
            <Text style={styles.badgeText}>COMMAND HQ ACCESS</Text>
            <Text style={styles.headingTitle}>
              {isRegistering ? 'Hero Recruitment' : 'Operative Sign In'}
            </Text>
            <Text style={styles.subtitle}>
              {isRegistering
                ? 'Register your field credentials and claim your tactical callsign.'
                : 'Enter your verified credentials to access the tactical mission board.'}
            </Text>
          </View>

          <View style={styles.formCard}>
            {isRegistering && (
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>TACTICAL CALLSIGN</Text>
                <TextInput
                  style={styles.textInput}
                  placeholder="e.g. ShadowRunner, Cipher"
                  placeholderTextColor="#666666"
                  value={callsign}
                  onChangeText={setCallsign}
                  autoCapitalize="words"
                />
              </View>
            )}

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>OPERATIVE EMAIL</Text>
              <TextInput
                style={styles.textInput}
                placeholder="operative@hero.hq"
                placeholderTextColor="#666666"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>ACCESS PASSWORD</Text>
              <TextInput
                style={styles.textInput}
                placeholder="Min. 6 characters..."
                placeholderTextColor="#666666"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />
            </View>

            <TouchableOpacity
              style={[styles.primaryBtn, loading && { opacity: 0.6 }]}
              onPress={handleAuth}
              disabled={loading}
              activeOpacity={0.8}
            >
              {loading ? (
                <ActivityIndicator color="#000000" size="small" />
              ) : (
                <Text style={styles.primaryBtnText}>
                  {isRegistering ? 'Enlist as Hero' : 'Authenticate & Enter HQ'}
                </Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.switchModeBtn}
              onPress={() => setIsRegistering(!isRegistering)}
              activeOpacity={0.7}
            >
              <Text style={styles.switchModeText}>
                {isRegistering
                  ? 'Already have credentials? Sign in here'
                  : 'Need field credentials? Register here'}
              </Text>
            </TouchableOpacity>

            {/* QUICK TEST BENCH FOR CODELAB 1 & 2 */}
            <View style={styles.demoSection}>
              <Text style={styles.demoSectionTitle}>UJI CODELAB 1 & 2 (LANGSUNG)</Text>
              <View style={styles.demoRow}>
                <TouchableOpacity
                  style={styles.demoBtn}
                  onPress={() => setActiveDemo('codelab1')}
                  activeOpacity={0.8}
                >
                  <Text style={styles.demoBtnText}>🔐 Codelab 1 (Vault)</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.demoBtn}
                  onPress={() => setActiveDemo('codelab2')}
                  activeOpacity={0.8}
                >
                  <Text style={styles.demoBtnText}>🌐 Codelab 2 (Bridge)</Text>
                </TouchableOpacity>
              </View>
            </View>

          </View>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// 1.5 STYLESHEET SECTION (MONOCHROME THEME)
const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    backgroundColor: '#000000',
  },
  scrollContent: {
    padding: 24,
    justifyContent: 'center',
    flexGrow: 1,
  },
  cardWrapper: {
    maxWidth: 480,
    width: '100%',
    alignSelf: 'center',
  },
  headerArea: {
    marginBottom: 24,
    alignItems: 'center',
  },
  badgeText: {
    color: '#737373',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginBottom: 8,
  },
  headingTitle: {
    color: '#ffffff',
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    color: '#888888',
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 18,
    maxWidth: 320,
  },
  formCard: {
    backgroundColor: '#0c0c0c',
    borderRadius: 16,
    padding: 24,
    borderWidth: 1,
    borderColor: '#1f1f1f',
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    color: '#888888',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1,
    marginBottom: 6,
  },
  textInput: {
    backgroundColor: '#141414',
    borderWidth: 1,
    borderColor: '#262626',
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: '#ffffff',
    fontSize: 14,
  },
  primaryBtn: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  primaryBtnText: {
    color: '#000000',
    fontSize: 14,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  switchModeBtn: {
    marginTop: 16,
    alignItems: 'center',
  },
  switchModeText: {
    color: '#737373',
    fontSize: 12,
    textDecorationLine: 'underline',
  },
  backButton: {
    backgroundColor: '#1f1f1f',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignSelf: 'flex-start',
    margin: 16,
    borderWidth: 1,
    borderColor: '#333333',
  },
  backButtonText: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '600',
  },
  demoSection: {
    marginTop: 24,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#262626',
  },
  demoSectionTitle: {
    color: '#737373',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1,
    textAlign: 'center',
    marginBottom: 10,
  },
  demoRow: {
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'center',
  },
  demoBtn: {
    flex: 1,
    backgroundColor: '#18181b',
    borderWidth: 1,
    borderColor: '#27272a',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  demoBtnText: {
    color: '#e4e4e7',
    fontSize: 11,
    fontWeight: '600',
  },
});
