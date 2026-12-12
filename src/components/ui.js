import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, StyleSheet } from 'react-native';
import { getCategories } from '../services/api';

export function Field({ label, ...props }) {
  return (
    <View>
      <Text style={s.label}>{label}</Text>
      <TextInput style={s.input} placeholderTextColor="#9CA3AF" autoCapitalize="none" {...props} />
    </View>
  );
}

export function Button({ title, onPress, loading, variant = 'primary', style }) {
  const bg = variant === 'primary' ? '#4F46E5' : variant === 'danger' ? '#DC2626' : '#fff';
  const color = variant === 'outline' ? '#4F46E5' : '#fff';
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={loading}
      style={[s.btn, { backgroundColor: bg }, variant === 'outline' && s.outline, style]}
    >
      {loading ? <ActivityIndicator color={color} /> : <Text style={[s.btnText, { color }]}>{title}</Text>}
    </TouchableOpacity>
  );
}

export function CategoryPicker({ value, onChange }) {
  const [cats, setCats] = useState([]);
  useEffect(() => { getCategories().then(setCats).catch(() => {}); }, []);
  return (
    <View>
      <Text style={s.label}>Category *</Text>
      <View style={s.wrap}>
        {cats.map((c) => (
          <TouchableOpacity key={c.id} onPress={() => onChange(c.id)} style={[s.pill, value === c.id && s.pillOn]}>
            <Text style={[s.pillText, value === c.id && { color: '#fff' }]}>{c.name}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  label: { marginTop: 14, marginBottom: 6, color: '#374151', fontWeight: '600' },
  input: { backgroundColor: '#fff', borderRadius: 12, paddingHorizontal: 14, height: 46, borderWidth: 1, borderColor: '#E5E7EB', color: '#111827' },
  btn: { borderRadius: 14, paddingVertical: 14, alignItems: 'center', marginTop: 20 },
  outline: { borderWidth: 1.5, borderColor: '#4F46E5' },
  btnText: { fontWeight: '700', fontSize: 15 },
  wrap: { flexDirection: 'row', flexWrap: 'wrap' },
  pill: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, backgroundColor: '#E5E7EB', marginRight: 8, marginBottom: 8 },
  pillOn: { backgroundColor: '#4F46E5' },
  pillText: { color: '#374151', fontSize: 13 },
});
