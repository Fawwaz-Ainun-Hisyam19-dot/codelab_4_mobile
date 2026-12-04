import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import SecureVaultDemo from '@/asset/SecureVaultDemo';

export default function Codelab1Screen() {
  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity style={styles.backBtn} onPress={() => router.replace('/')}>
        <Text style={styles.backBtnText}>← Kembali ke HQ</Text>
      </TouchableOpacity>
      <SecureVaultDemo />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  backBtn: {
    padding: 12,
    marginHorizontal: 16,
    marginTop: 8,
    backgroundColor: '#1f1f1f',
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  backBtnText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
});
