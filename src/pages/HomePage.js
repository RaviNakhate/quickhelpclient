import React, { useCallback, useEffect, useState } from 'react';
import { View, Text, FlatList, RefreshControl, ActivityIndicator, TouchableOpacity, StyleSheet } from 'react-native';
import SearchBar from '../components/SearchBar';
import CategoryCard from '../components/CategoryCard';
import HelperCard from '../components/HelperCard';
import { getCategories, getHelpers } from '../services/api';
import { useApp } from '../context/AppContext';

export default function HomePage({ navigate, onChangeLocation }) {
  const { location } = useApp();
  const [categories, setCategories] = useState([]);
  const [helpers, setHelpers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setError(null);
    try {
      const [c, h] = await Promise.all([getCategories(), getHelpers()]);
      setCategories(c);
      setHelpers(h.slice(0, 10));
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => { load(); }, [location]);

  const header = (
    <View>
      <View style={styles.top}>
        <TouchableOpacity onPress={onChangeLocation}>
          <Text style={styles.small}>Your location</Text>
          <Text style={styles.place}>📍 {location.city}, {location.state} ▾</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Find help near you</Text>
        <View style={{ marginTop: 14 }}><SearchBar onPress={() => navigate('search')} /></View>
      </View>

      <Text style={styles.section}>Categories</Text>
      <View style={styles.grid}>
        {categories.map((c) => (
          <CategoryCard key={c.id} category={c} onPress={(cat) => navigate('search', { categoryId: cat.id })} />
        ))}
      </View>

      <Text style={styles.section}>Helpers in {location.city}</Text>
      {error && (
        <View style={styles.errBox}>
          <Text style={styles.errText}>{error}</Text>
          <TouchableOpacity onPress={() => { setLoading(true); load(); }}><Text style={styles.retry}>Retry</Text></TouchableOpacity>
        </View>
      )}
      {!error && helpers.length === 0 && !loading && (
        <Text style={styles.empty}>No helpers registered in {location.city} yet.</Text>
      )}
    </View>
  );

  if (loading) return <View style={styles.center}><ActivityIndicator size="large" color="#4F46E5" /></View>;

  return (
    <FlatList
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 24 }}
      data={helpers}
      keyExtractor={(h) => String(h.id)}
      ListHeaderComponent={header}
      renderItem={({ item }) => <View style={{ paddingHorizontal: 16 }}><HelperCard helper={item} /></View>}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); load(); }} />}
    />
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F4F6' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  top: { backgroundColor: '#4F46E5', padding: 20, paddingTop: 48, borderBottomLeftRadius: 28, borderBottomRightRadius: 28 },
  small: { color: '#C7D2FE', fontSize: 12 },
  place: { color: '#fff', fontSize: 15, fontWeight: '600', marginTop: 2 },
  title: { color: '#fff', fontSize: 24, fontWeight: '800', marginTop: 14 },
  section: { fontSize: 17, fontWeight: '700', color: '#111827', marginHorizontal: 16, marginTop: 20, marginBottom: 12 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 8 },
  errBox: { margin: 16, padding: 14, backgroundColor: '#FEE2E2', borderRadius: 12 },
  errText: { color: '#991B1B' },
  retry: { color: '#B91C1C', fontWeight: '700', marginTop: 8 },
  empty: { textAlign: 'center', color: '#6B7280', marginTop: 10, paddingHorizontal: 20 },
});
