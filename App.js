import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { AppProvider, useApp } from './src/context/AppContext';
import SplashScreen from './src/components/SplashScreen';
import HomePage from './src/pages/HomePage';
import SearchPage from './src/pages/SearchPage';
import ProfilePage from './src/pages/ProfilePage';
import LocationPage from './src/pages/LocationPage';

const TABS = [
  { key: 'home', label: 'Home', icon: '🏠' },
  { key: 'search', label: 'Search', icon: '🔍' },
  { key: 'profile', label: 'Profile', icon: '👤' },
];

function Root() {
  const { ready, location } = useApp();
  const [tab, setTab] = useState('home');
  const [params, setParams] = useState({});
  const [searchKey, setSearchKey] = useState(0);
  const [changingLocation, setChangingLocation] = useState(false);

  if (!ready) return <SplashScreen />;

  // Location is required: GPS or manual state/city selection.
  if (!location || changingLocation) {
    return (
      <>
        <StatusBar style="light" />
        <LocationPage canCancel={!!location} onDone={() => setChangingLocation(false)} onCancel={() => setChangingLocation(false)} />
      </>
    );
  }

  const navigate = (to, p = {}) => {
    if (to === 'search') setSearchKey((k) => k + 1); // remount so autoFocus + category preset apply
    setParams(p);
    setTab(to);
  };

  return (
    <View style={styles.root}>
      <StatusBar style={tab === 'profile' ? 'dark' : 'light'} />
      <View style={{ flex: 1 }}>
        {tab === 'home' && <HomePage navigate={navigate} onChangeLocation={() => setChangingLocation(true)} />}
        {tab === 'search' && <SearchPage key={searchKey} initialCategoryId={params.categoryId || null} />}
        {tab === 'profile' && <ProfilePage />}
      </View>
      <View style={styles.bar}>
        {TABS.map((t) => (
          <TouchableOpacity key={t.key} style={styles.tab} onPress={() => navigate(t.key)}>
            <Text style={[styles.icon, tab !== t.key && { opacity: 0.5 }]}>{t.icon}</Text>
            <Text style={[styles.label, tab === t.key && styles.labelOn]}>{t.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

export default function App() {
  return <AppProvider><Root /></AppProvider>;
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#fff' },
  bar: { flexDirection: 'row', borderTopWidth: 1, borderTopColor: '#E5E7EB', backgroundColor: '#fff', paddingBottom: 8, paddingTop: 6 },
  tab: { flex: 1, alignItems: 'center' },
  icon: { fontSize: 22 },
  label: { fontSize: 11, color: '#9CA3AF', marginTop: 2 },
  labelOn: { color: '#4F46E5', fontWeight: '700' },
});
