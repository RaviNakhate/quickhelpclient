import React, { useState } from 'react';
import { View, Text, Switch, Alert, StyleSheet } from 'react-native';
import { Field, Button, CategoryPicker } from './ui';
import { updateMe } from '../services/api';
import { useApp } from '../context/AppContext';
import StateCityPicker from './StateCityPicker';

export default function ProfileEditor() {
  const { helper, setHelper, signOut } = useApp();
  const [f, setF] = useState({
    name: helper.name, category_id: helper.category_id, mobile_number: helper.mobile_number,
    state: helper.state, city: helper.city, address: helper.address || '', rate_info: helper.rate_info || '',
    is_available: !!helper.is_available,
  });
  const [saving, setSaving] = useState(false);
  const set = (k) => (v) => setF((p) => ({ ...p, [k]: v }));

  const save = async () => {
    setSaving(true);
    try {
      const updated = await updateMe({ ...f, address: f.address.trim() || null, rate_info: f.rate_info.trim() || null });
      setHelper(updated);
      Alert.alert('Saved', 'Profile updated.');
    } catch (e) {
      Alert.alert('Could not save', e.message);
    } finally {
      setSaving(false);
    }
  };

  const logout = () =>
    Alert.alert('Logout', 'Do you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Logout', style: 'destructive', onPress: signOut },
    ]);

  return (
    <View>
      <View style={s.head}>
        <View style={s.avatar}><Text style={s.avatarText}>{helper.name.charAt(0).toUpperCase()}</Text></View>
        <Text style={s.name}>{helper.name}</Text>
        <Text style={s.meta}>{helper.category} · ⭐ {Number(helper.rating).toFixed(1)}</Text>
        <Text style={s.meta}>✉️ {helper.email}</Text>
      </View>

      <Text style={s.section}>Update profile</Text>
      <Field label="Name" value={f.name} onChangeText={set('name')} autoCapitalize="words" />
      <CategoryPicker value={f.category_id} onChange={set('category_id')} />
      <Field label="Mobile Number" value={f.mobile_number} onChangeText={set('mobile_number')} keyboardType="phone-pad" maxLength={13} />
      <StateCityPicker state={f.state} city={f.city} onChange={(v) => setF((p) => ({ ...p, ...v }))} />
      <Field label="Address / Area" value={f.address} onChangeText={set('address')} autoCapitalize="sentences" />
      <Field label="Rate / Fare" value={f.rate_info} onChangeText={set('rate_info')} autoCapitalize="sentences" />
      <View style={s.switchRow}>
        <Text style={s.switchLabel}>Available for work</Text>
        <Switch value={f.is_available} onValueChange={set('is_available')} trackColor={{ true: '#818CF8' }} thumbColor={f.is_available ? '#4F46E5' : '#f4f3f4'} />
      </View>
      <Button title="Save Changes" onPress={save} loading={saving} />
      <Button title="Logout" variant="danger" onPress={logout} />
    </View>
  );
}

const s = StyleSheet.create({
  head: { alignItems: 'center', marginBottom: 8 },
  avatar: { width: 84, height: 84, borderRadius: 42, backgroundColor: '#4F46E5', alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#fff', fontSize: 34, fontWeight: '700' },
  name: { fontSize: 22, fontWeight: '700', marginTop: 10, color: '#111827' },
  meta: { color: '#6B7280', marginTop: 4 },
  section: { fontSize: 17, fontWeight: '700', color: '#111827', marginTop: 20 },
  switchRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 16 },
  switchLabel: { color: '#374151', fontWeight: '600' },
});
