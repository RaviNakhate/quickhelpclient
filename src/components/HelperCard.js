import React from 'react';
import { View, Text, TouchableOpacity, Linking, Alert, StyleSheet } from 'react-native';

const COLORS = ['#6366F1', '#10B981', '#F59E0B', '#EF4444', '#3B82F6', '#8B5CF6'];

const waLink = (num) => {
  const d = num.replace(/\D/g, '');
  return `https://wa.me/${d.length === 10 ? '91' + d : d}`;
};
const open = (url) => Linking.openURL(url).catch(() => Alert.alert('Unable to open', 'No app available to handle this action.'));

export default function HelperCard({ helper }) {
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <View style={[styles.avatar, { backgroundColor: COLORS[helper.id % COLORS.length] }]}>
          <Text style={styles.avatarText}>{helper.name.charAt(0).toUpperCase()}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <View style={styles.row}>
            <Text style={styles.name} numberOfLines={1}>{helper.name}</Text>
            <Text style={styles.rating}>⭐ {Number(helper.rating).toFixed(1)}</Text>
          </View>
          <View style={styles.row}>
            <View style={styles.badge}><Text style={styles.badgeText}>{helper.category}</Text></View>
            <Text style={[styles.status, { color: helper.is_available ? '#059669' : '#9CA3AF' }]}>
              ● {helper.is_available ? 'Available' : 'Busy'}
            </Text>
          </View>
        </View>
      </View>

      <Text style={styles.meta}>📍 {[helper.address, helper.city].filter(Boolean).join(', ')}</Text>
      {!!helper.rate_info && <Text style={styles.meta}>💰 {helper.rate_info}</Text>}
      <Text style={styles.meta}>📞 {helper.mobile_number}</Text>

      <View style={[styles.row, { marginTop: 10 }]}>
        <TouchableOpacity style={[styles.btn, { backgroundColor: '#2563EB' }]} onPress={() => open(`tel:${helper.mobile_number}`)}>
          <Text style={styles.btnText}>Call Now</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.btn, { backgroundColor: '#16A34A', marginRight: 0 }]} onPress={() => open(waLink(helper.mobile_number))}>
          <Text style={styles.btnText}>WhatsApp</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 14, marginBottom: 12, elevation: 2 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  avatar: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  avatarText: { color: '#fff', fontSize: 20, fontWeight: '700' },
  name: { fontSize: 16, fontWeight: '700', color: '#111827', flex: 1 },
  rating: { fontSize: 13, color: '#374151' },
  badge: { backgroundColor: '#EEF2FF', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 8, marginTop: 4 },
  badgeText: { color: '#4338CA', fontSize: 11, fontWeight: '600' },
  status: { fontSize: 12, marginTop: 4 },
  meta: { marginTop: 6, color: '#4B5563', fontSize: 13 },
  btn: { flex: 1, marginRight: 8, paddingVertical: 10, borderRadius: 10, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: '600', fontSize: 13 },
});
