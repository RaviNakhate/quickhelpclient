import React from 'react';
import { View, TextInput, Text, TouchableOpacity, StyleSheet } from 'react-native';

// With `onPress` it is a tap-to-search button; otherwise a live input.
export default function SearchBar({ value, onChangeText, onPress, autoFocus, placeholder = 'Search name, category or area' }) {
  const inner = (
    <View style={styles.box}>
      <Text style={styles.icon}>🔍</Text>
      {onPress ? (
        <Text style={styles.placeholder}>{placeholder}</Text>
      ) : (
        <>
          <TextInput style={styles.input} value={value} onChangeText={onChangeText} placeholder={placeholder}
            placeholderTextColor="#9CA3AF" autoFocus={autoFocus} returnKeyType="search" />
          {!!value && (
            <TouchableOpacity onPress={() => onChangeText('')}><Text style={styles.clear}>✕</Text></TouchableOpacity>
          )}
        </>
      )}
    </View>
  );
  return onPress ? <TouchableOpacity activeOpacity={0.8} onPress={onPress}>{inner}</TouchableOpacity> : inner;
}

const styles = StyleSheet.create({
  box: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 14, paddingHorizontal: 14, height: 48, elevation: 2 },
  icon: { fontSize: 16, marginRight: 8 },
  input: { flex: 1, fontSize: 15, color: '#111827' },
  placeholder: { color: '#9CA3AF', fontSize: 15 },
  clear: { color: '#6B7280', fontSize: 16, padding: 4 },
});
