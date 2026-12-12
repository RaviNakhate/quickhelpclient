import React from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';

export default function SplashScreen() {
  return (
    <View style={styles.wrap}>
      <View style={styles.logo}><Text style={styles.emoji}>🛠️</Text></View>
      <Text style={styles.name}>QuickHelp</Text>
      <Text style={styles.tag}>Local helpers, one tap away</Text>
      <ActivityIndicator size="large" color="#fff" style={{ marginTop: 40 }} />
      <Text style={styles.loading}>Loading…</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: '#4F46E5', alignItems: 'center', justifyContent: 'center' },
  logo: { width: 110, height: 110, borderRadius: 30, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', elevation: 8 },
  emoji: { fontSize: 56 },
  name: { color: '#fff', fontSize: 32, fontWeight: '800', marginTop: 20 },
  tag: { color: '#C7D2FE', marginTop: 6 },
  loading: { color: '#E0E7FF', marginTop: 12 },
});
