// src/components/NewsCard.js
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Linking, Dimensions } from 'react-native';
import { Image } from 'expo-image';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { SPACING, RADIUS, FONTS } from '../constants/theme';

const { width } = Dimensions.get('window');
const CARD_W = width * 0.72;

const PLACEHOLDER = 'https://via.placeholder.com/600x300/2a1f12/c9a66b?text=JKT48+News';

export default function NewsCard({ item }) {
  const { colors } = useTheme();
  if (!item) return null;

  const date = item.date
    ? new Date(item.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })
    : '';

  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: colors.bgCard, borderColor: colors.borderLight }]}
      onPress={() => item.url && Linking.openURL(item.url)}
      activeOpacity={0.88}
    >
      <Image
        source={{ uri: item.background_image || item.image || PLACEHOLDER }}
        style={styles.img}
        contentFit="cover"
        transition={300}
      />
      <View style={styles.body}>
        <View style={styles.metaRow}>
          <View style={[styles.cat, { backgroundColor: colors.primary + '22', borderColor: colors.primary + '55' }]}>
            <Text style={[styles.catTxt, { color: colors.primary }]}>{item.category || 'Berita'}</Text>
          </View>
          <Text style={[styles.date, { color: colors.textMuted }]}>{date}</Text>
        </View>
        <Text style={[styles.title, { color: colors.text }]} numberOfLines={2}>{item.title}</Text>
        <View style={styles.footer}>
          <Text style={[styles.more, { color: colors.primary }]}>Baca</Text>
          <MaterialCommunityIcons name="chevron-right" size={14} color={colors.primary} />
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { width: CARD_W, borderRadius: RADIUS.lg, borderWidth: 1, overflow: 'hidden', marginRight: SPACING.sm },
  img: { width: '100%', height: 130 },
  body: { padding: 12 },
  metaRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  cat: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: RADIUS.full, borderWidth: 1 },
  catTxt: { fontSize: 9, ...FONTS.bold },
  date: { fontSize: 10 },
  title: { fontSize: 13, ...FONTS.bold, lineHeight: 19, height: 38, marginBottom: 8 },
  footer: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  more: { fontSize: 11, ...FONTS.semibold },
});
