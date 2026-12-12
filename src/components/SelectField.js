import React, { useMemo, useState } from 'react';
import { View, Text, TouchableOpacity, Modal, FlatList, TextInput, Pressable, StyleSheet } from 'react-native';

// Dropdown (select box): tap to open a list, tap an item to choose it.
export default function SelectField({ label, value, options, onChange, placeholder = 'Select', disabled }) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');

  const list = useMemo(
    () => options.filter((o) => o.toLowerCase().includes(q.trim().toLowerCase())),
    [options, q]
  );
  const close = () => { setOpen(false); setQ(''); };
  const pick = (item) => { onChange(item); close(); };

  return (
    <View>
      <Text style={s.label}>{label}</Text>
      <TouchableOpacity style={[s.box, disabled && s.disabled]} disabled={disabled} onPress={() => setOpen(true)} activeOpacity={0.7}>
        <Text style={[s.value, !value && s.placeholder]} numberOfLines={1}>{value || placeholder}</Text>
        <Text style={s.arrow}>▾</Text>
      </TouchableOpacity>

      <Modal visible={open} transparent animationType="slide" onRequestClose={close}>
        <Pressable style={s.backdrop} onPress={close} />
        <View style={s.sheet}>
          <View style={s.handle} />
          <Text style={s.title}>{label.replace(' *', '')}</Text>
          {options.length > 12 && (
            <TextInput style={s.search} value={q} onChangeText={setQ} placeholder="Search…" placeholderTextColor="#9CA3AF" />
          )}
          <FlatList
            data={list}
            keyExtractor={(i) => i}
            keyboardShouldPersistTaps="handled"
            ListEmptyComponent={<Text style={s.empty}>No results</Text>}
            renderItem={({ item }) => (
              <TouchableOpacity style={s.item} onPress={() => pick(item)}>
                <Text style={[s.itemText, item === value && s.itemOn]}>{item}</Text>
                {item === value && <Text style={s.tick}>✓</Text>}
              </TouchableOpacity>
            )}
          />
        </View>
      </Modal>
    </View>
  );
}

const s = StyleSheet.create({
  label: { marginTop: 14, marginBottom: 6, color: '#374151', fontWeight: '600' },
  box: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#fff', borderRadius: 12, paddingHorizontal: 14, height: 46, borderWidth: 1, borderColor: '#E5E7EB' },
  disabled: { backgroundColor: '#F3F4F6' },
  value: { flex: 1, color: '#111827', fontSize: 15 },
  placeholder: { color: '#9CA3AF' },
  arrow: { color: '#6B7280', fontSize: 16, marginLeft: 8 },
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)' },
  sheet: { backgroundColor: '#fff', borderTopLeftRadius: 22, borderTopRightRadius: 22, padding: 16, maxHeight: '70%' },
  handle: { alignSelf: 'center', width: 40, height: 4, borderRadius: 2, backgroundColor: '#D1D5DB', marginBottom: 10 },
  title: { fontSize: 17, fontWeight: '700', color: '#111827', marginBottom: 10 },
  search: { backgroundColor: '#F3F4F6', borderRadius: 10, paddingHorizontal: 12, height: 42, marginBottom: 8, color: '#111827' },
  item: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 13, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  itemText: { fontSize: 15, color: '#111827' },
  itemOn: { color: '#4F46E5', fontWeight: '700' },
  tick: { color: '#4F46E5', fontWeight: '700' },
  empty: { textAlign: 'center', color: '#6B7280', padding: 20 },
});