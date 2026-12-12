import React, { useState } from 'react';
import { View, Text, ScrollView, Alert, StyleSheet } from 'react-native';
import { Button } from '../components/ui';
import StateCityPicker from '../components/StateCityPicker';
import { useApp } from '../context/AppContext';

export default function LocationPage({ onDone, onCancel, canCancel }) {
  const { location, chooseLocation } = useApp();
  const [sel, setSel] = useState({ state: location?.state || '', city: location?.city || '' });

  const save = async () => {
    if (!sel.state || !sel.city) {
      return Alert.alert('Select location', 'Please select both state and city.');
    }
    await chooseLocation(sel);
    onDone();
  };

  return (
    <View style={s.container}>
      <View style={s.top}>
        <Text style={s.title}>Select your location</Text>
        <Text style={s.sub}>We show helpers available in your city.</Text>
      </View>

      <ScrollView contentContainerStyle={s.body}>
        <StateCityPicker
          state={sel.state}
          city={sel.city}
          onChange={(v) => setSel((p) => ({ ...p, ...v }))}
        />
        <Button title="Continue" onPress={save} />
        {canCancel && <Button title="Cancel" variant="outline" onPress={onCancel} />}
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F4F6' },
  top: { backgroundColor: '#4F46E5', padding: 20, paddingTop: 56, paddingBottom: 28, borderBottomLeftRadius: 24, borderBottomRightRadius: 24 },
  title: { color: '#fff', fontSize: 24, fontWeight: '800' },
  sub: { color: '#C7D2FE', marginTop: 4 },
  body: { padding: 20 },
});