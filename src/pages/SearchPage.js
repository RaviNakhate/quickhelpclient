import React, { useEffect, useMemo, useRef, useState } from 'react';
import { View, Text, FlatList, ScrollView, TouchableOpacity, RefreshControl, ActivityIndicator, StyleSheet } from 'react-native';
import SearchBar from '../components/SearchBar';
import HelperCard from '../components/HelperCard';
import { getCategories, getHelpers } from '../services/api';
import { useApp } from '../context/AppContext';

const priceOf = (h) => {
  const m = (h.rate_info || '').match(/\d+/);
  return m ? parseInt(m[0], 10) : Infinity;
};

function Chip({ label, on, onPress }) {
  return (
    <TouchableOpacity onPress={onPress} style={[styles.chip, on && styles.chipOn]}>
      <Text style={[styles.chipText, on && styles.chipTextOn]}>{label}</Text>
    </TouchableOpacity>
  );
}

export default function SearchPage({ initialCategoryId = null }) {
  const { location } = useApp();
  const [query, setQuery] = useState('');
  const [categoryId, setCategoryId] = useState(initialCategoryId);
  const [categories, setCategories] = useState([]);
  const [helpers, setHelpers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [sort, setSort] = useState(null);
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const reqId = useRef(0);

  useEffect(() => { getCategories().then(setCategories).catch(() => {}); }, []);

  const fetchHelpers = async (silent) => {
    const id = ++reqId.current;
    if (!silent) setLoading(true);
    setError(null);
    try {
      const data = await getHelpers({ categoryId, search: query.trim() });
      if (id === reqId.current) setHelpers(data);
    } catch (e) {
      if (id === reqId.current) setError(e.message);
    } finally {
      if (id === reqId.current) { setLoading(false); setRefreshing(false); }
    }
  };

  useEffect(() => {
    const t = setTimeout(() => fetchHelpers(), 300);
    return () => clearTimeout(t);
  }, [query, categoryId]);

  const shown = useMemo(() => {
    const list = onlyAvailable ? helpers.filter((h) => h.is_available) : [...helpers];
    if (sort === 'rating') list.sort((a, b) => b.rating - a.rating);
    if (sort === 'price') list.sort((a, b) => priceOf(a) - priceOf(b));
    return list;
  }, [helpers, sort, onlyAvailable]);

  return (
    <View style={styles.container}>
      <View style={styles.top}>
        <SearchBar value={query} onChangeText={setQuery} autoFocus />
        <Text style={styles.loc}>📍 {location.city}, {location.state}</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 8 }}>
          <Chip label="All" on={categoryId === null} onPress={() => setCategoryId(null)} />
          {categories.map((c) => <Chip key={c.id} label={c.name} on={categoryId === c.id} onPress={() => setCategoryId(c.id)} />)}
        </ScrollView>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 4 }}>
          <Chip label="⭐ Rating" on={sort === 'rating'} onPress={() => setSort(sort === 'rating' ? null : 'rating')} />
          <Chip label="💰 Price" on={sort === 'price'} onPress={() => setSort(sort === 'price' ? null : 'price')} />
          <Chip label="● Available" on={onlyAvailable} onPress={() => setOnlyAvailable(!onlyAvailable)} />
        </ScrollView>
      </View>

      {loading ? (
        <View style={styles.center}><ActivityIndicator size="large" color="#4F46E5" /></View>
      ) : (
        <FlatList
          data={shown}
          keyExtractor={(h) => String(h.id)}
          contentContainerStyle={{ padding: 16 }}
          renderItem={({ item }) => <HelperCard helper={item} />}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); fetchHelpers(true); }} />}
          ListEmptyComponent={<Text style={styles.empty}>{error || `No helpers found in ${location.city}.`}</Text>}
          keyboardShouldPersistTaps="handled"
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F4F6' },
  top: { backgroundColor: '#4F46E5', paddingTop: 44, paddingHorizontal: 16, paddingBottom: 10 },
  loc: { color: '#C7D2FE', marginTop: 10, fontSize: 12 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  chip: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.18)', marginRight: 8, marginBottom: 6 },
  chipOn: { backgroundColor: '#fff' },
  chipText: { color: '#E0E7FF', fontSize: 13 },
  chipTextOn: { color: '#4338CA', fontWeight: '700' },
  empty: { textAlign: 'center', color: '#6B7280', marginTop: 40, paddingHorizontal: 20 },
});
