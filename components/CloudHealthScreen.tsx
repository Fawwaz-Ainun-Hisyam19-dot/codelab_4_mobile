import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { supabase, testCloudBridge } from '@/lib/supabase';

interface CloudStatus {
  loading: boolean;
  message: string | null;
  success: boolean | null;
}

export default function CloudHealthScreen() {
  const [cloudStatus, setCloudStatus] = useState<CloudStatus>({
    loading: false,
    message: null,
    success: null,
  });

  const checkConnection = async () => {
    setCloudStatus({ loading: true, message: null, success: null });

    const result = await testCloudBridge();

    setCloudStatus({
      loading: false,
      message: result
        ? 'Connection to PostgreSQL Supabase established successfully!'
        : 'Failed to establish connection to Supabase.',
      success: result,
    });
  };

  useEffect(() => {
    checkConnection();
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.cardWrapper}>
          <View style={styles.cloudCard}>
            <Text style={styles.sectionHeader}>CODELAB 2: CLOUD BRIDGE</Text>
            <Text style={styles.cardTitle}>Supabase Health Check</Text>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>TARGET URL</Text>
              <Text style={styles.infoValue} numberOfLines={1}>
                {(supabase as any)?.supabaseUrl || 'Missing .env configuration'}
              </Text>
            </View>

            <TouchableOpacity
              style={styles.checkBtn}
              onPress={checkConnection}
              disabled={cloudStatus.loading}
              activeOpacity={0.8}
            >
              {cloudStatus.loading ? (
                <ActivityIndicator color="#000000" size="small" />
              ) : (
                <Text style={styles.checkBtnText}>Test Cloud Bridge</Text>
              )}
            </TouchableOpacity>

            {cloudStatus.message && (
              <View
                style={[
                  styles.statusBox,
                  cloudStatus.success ? styles.statusSuccess : styles.statusError,
                ]}
              >
                <Text
                  style={[
                    styles.statusText,
                    cloudStatus.success ? styles.textSuccess : styles.textError,
                  ]}
                >
                  {cloudStatus.message}
                </Text>
              </View>
            )}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#000000',
  },
  scrollContent: {
    padding: 24,
    justifyContent: 'center',
    minHeight: '100%',
  },
  cardWrapper: {
    width: '100%',
    maxWidth: 420,
    alignSelf: 'center',
  },
  cloudCard: {
    backgroundColor: '#0a0a0a',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#262626',
    padding: 24,
  },
  sectionHeader: {
    color: '#737373',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 1.5,
    marginBottom: 4,
  },
  cardTitle: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  infoRow: {
    backgroundColor: '#141414',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#262626',
    marginBottom: 16,
  },
  infoLabel: {
    color: '#a3a3a3',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  infoValue: {
    color: '#e5e5e5',
    fontSize: 12,
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
  },
  checkBtn: {
    backgroundColor: '#ffffff',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 16,
  },
  checkBtnText: {
    color: '#000000',
    fontSize: 14,
    fontWeight: 'bold',
  },
  statusBox: {
    padding: 14,
    borderRadius: 8,
    borderWidth: 1,
  },
  statusSuccess: {
    backgroundColor: '#052e16',
    borderColor: '#15803d',
  },
  statusError: {
    backgroundColor: '#450a0a',
    borderColor: '#b91c1c',
  },
  statusText: {
    fontSize: 13,
    textAlign: 'center',
    fontWeight: '500',
  },
  textSuccess: {
    color: '#4ade80',
  },
  textError: {
    color: '#f87171',
  },
});
