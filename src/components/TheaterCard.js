// src/components/TheaterCard.js
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Linking } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { SPACING, RADIUS, FONTS } from '../constants/theme';
import { isErine } from '../api/jkt48Api';

export default function TheaterCard({ item, isErineShow }) {
  const { colors } = useTheme();
  if (!item) return null;

  const members = item.lineup || item.members || [];
  const date = item.date
    ? new Date(item.date).toLocaleDateString('id-ID', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })
    : 'TBA';
  const time = (item.start_time || item.time || '19:00').substring(0, 5);

  return (
    <TouchableOpacity
      style={[
        styles.card,
        { backgroundColor: colors.bgCard, borderColor: isErineShow ? colors.primary : colors.borderLight },
        isErineShow && styles.cardGlow,
      ]}
      onPress={() => (item.url || item.link) && Linking.openURL(item.url || item.link)}
      activeOpacity={0.85}
    >
      {/* Top row */}
      <View style={styles.topRow}>
        <View style={[styles.dateBadge, { backgroundColor: colors.primary + '1A' }]}>
          <MaterialCommunityIcons name="calendar" size={11} color={colors.primary} />
          <Text style={[styles.dateTxt, { color: colors.primary }]}>{date}</Text>
        </View>
        <View style={styles.rightBadges}>
          <View style={[styles.timeBadge, { backgroundColor: colors.bgCardLight }]}>
            <MaterialCommunityIcons name="clock-outline" size={11} color={colors.textMuted} />
            <Text style={[styles.timeTxt, { color: colors.textMuted }]}>{time} WIB</Text>
          </View>
          {isErineShow && (
            <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.erineBadge}>
              <MaterialCommunityIcons name="star-four-points" size={9} color="#fff" />
              <Text style={styles.erineTxt}>ERINE</Text>
            </LinearGradient>
          )}
        </View>
      </View>

      {/* Title */}
      <Text style={[styles.title, { color: colors.text }]} numberOfLines={2}>{item.title || 'Pertunjukan Teater JKT48'}</Text>
      {item.setlist && (
        <View style={styles.setlistRow}>
          <MaterialCommunityIcons name="music-note" size={12} color={colors.textMuted} />
          <Text style={[styles.setlistTxt, { color: colors.textMuted }]}>{item.setlist}</Text>
        </View>
      )}

      {/* Members */}
      {members.length > 0 && (
        <View style={[styles.memberBox, { backgroundColor: colors.bgCardLight, borderColor: colors.borderLight }]}>
          <View style={styles.memberHeader}>
            <MaterialCommunityIcons name="account-group-outline" size={13} color={colors.primary} />
            <Text style={[styles.memberLabel, { color: colors.primary }]}>Member ({members.length})</Text>
          </View>
          <Text style={[styles.memberNames, { color: colors.textSecondary }]} numberOfLines={2}>
            {members.map((m, i) => {
              const n = typeof m === 'object' ? m.name : m;
              return isErine(n)
                ? <Text key={i} style={{ color: colors.primary, ...FONTS.bold }}>{n}{i < members.length - 1 ? ', ' : ''}</Text>
                : `${n}${i < members.length - 1 ? ', ' : ''}`;
            })}
          </Text>
        </View>
      )}

      {(item.url || item.link) && (
        <View style={[styles.footer, { borderTopColor: colors.borderLight }]}>
          <Text style={[styles.footerTxt, { color: colors.primary }]}>Lihat Detail &amp; Tiket</Text>
          <MaterialCommunityIcons name="open-in-new" size={13} color={colors.primary} />
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    padding: SPACING.md,
    marginHorizontal: SPACING.md,
    marginBottom: SPACING.sm,
  },
  cardGlow: {
    borderWidth: 1.5,
    elevation: 4,
    shadowColor: '#c9a66b',
    shadowOpacity: 0.25,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },
  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8, gap: 6 },
  dateBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 8, paddingVertical: 4, borderRadius: RADIUS.sm, flex: 1 },
  dateTxt: { fontSize: 11, ...FONTS.semibold },
  rightBadges: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  timeBadge: { flexDirection: 'row', alignItems: 'center', gap: 3, paddingHorizontal: 7, paddingVertical: 4, borderRadius: RADIUS.sm },
  timeTxt: { fontSize: 11 },
  erineBadge: { flexDirection: 'row', alignItems: 'center', gap: 3, paddingHorizontal: 8, paddingVertical: 4, borderRadius: RADIUS.sm },
  erineTxt: { color: '#fff', fontSize: 9, ...FONTS.black, letterSpacing: 0.5 },
  title: { fontSize: 15, ...FONTS.bold, lineHeight: 21, marginBottom: 4 },
  setlistRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 8 },
  setlistTxt: { fontSize: 12 },
  memberBox: { borderRadius: RADIUS.sm, borderWidth: 1, padding: 8, marginTop: 8 },
  memberHeader: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 4 },
  memberLabel: { fontSize: 11, ...FONTS.bold },
  memberNames: { fontSize: 12, lineHeight: 18 },
  footer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', gap: 4, marginTop: 10, paddingTop: 8, borderTopWidth: 0.5 },
  footerTxt: { fontSize: 12, ...FONTS.semibold },
});
