import React from 'react';
import { TouchableOpacity, Text, View, StyleSheet } from 'react-native';

const ICONS = {
  auto: '🛺', plumber: '🔧', electrician: '💡', cleaning: '🧹',
  carpenter: '🪚', ac: '❄️', cook: '🍳', painter: '🎨', tutor: '📚',
  travel: '🚗', 'bike service': '🚲', transport: '🚚'
};

export default function CategoryCard({ category, onPress }) {
  return (
    <TouchableOpacity style={styles.wrap} onPress={() => onPress(category)} activeOpacity={0.8}>
      <View style={[styles.icon, category.is_transport && styles.highlight]}>
        <Text style={styles.emoji}>{ICONS[category.icon_name] || '🔍'}</Text>
      </View>
      <Text style={styles.label} numberOfLines={2}>{category.name}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  wrap: { width: '25%', alignItems: 'center', marginBottom: 16 },
  icon: { width: 58, height: 58, borderRadius: 18, backgroundColor: '#EEF2FF', alignItems: 'center', justifyContent: 'center' },
  highlight: { backgroundColor: '#FEF3C7', borderWidth: 1.5, borderColor: '#F59E0B' },
  emoji: { fontSize: 26 },
  label: { marginTop: 6, fontSize: 12, textAlign: 'center', color: '#374151', fontWeight: '500' },
});
