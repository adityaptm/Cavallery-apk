// src/components/ErineBioCard.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { useTheme } from '../context/ThemeContext';
import { SPACING, FONTS, RADIUS } from '../constants/theme';

export default function ErineBioCard() {
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.bgCard, borderColor: colors.border }]}>
      <Image 
        source={{ uri: 'https://cavallery.id/wp-content/uploads/2026/04/parine.jpg' }} 
        style={styles.img} 
      />
      <View style={styles.info}>
        <Text style={[styles.name, { color: colors.text }]}>Catherina Vallencia (Erine)</Text>
        <Text style={[styles.desc, { color: colors.textSecondary }]}>Member JKT48 - Generasi 12</Text>
        <Text style={[styles.jiko, { color: colors.textMuted }]}>
          "Hadir dengan seribu kejutan, Checkmate! Siap memenangkan hatimu."
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    margin: SPACING.md,
    padding: SPACING.md,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  img: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 18,
    ...FONTS.bold,
  },
  desc: {
    fontSize: 14,
    marginVertical: 4,
  },
  jiko: {
    fontSize: 12,
    fontStyle: 'italic',
  },
});
