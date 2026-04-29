// src/components/BirthdayCard.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { RADIUS, SPACING, FONTS } from '../constants/theme';
import { isErine } from '../api/jkt48Api';

export default function BirthdayCard({ item }) {
  const { colors, isDarkMode } = useTheme();
  const erineCard = isErine(item.name);

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long' });
    } catch {
      return dateStr;
    }
  };

  return (
    <View style={[
      styles.wrapper, 
      { 
        backgroundColor: colors.bgCard, 
        borderColor: erineCard ? colors.primary : colors.borderLight 
      },
      erineCard && styles.erineGlow
    ]}>
      <View style={styles.container}>
        {/* Icon */}
        <LinearGradient
          colors={erineCard ? [colors.primary, colors.primaryDark] : [colors.bgCardLight, colors.borderLight]}
          style={styles.iconWrap}
        >
          <MaterialCommunityIcons 
            name={item.is_today ? "cake-variant" : "gift-outline"} 
            size={22} 
            color={erineCard ? "#fff" : colors.primary} 
          />
        </LinearGradient>

        {/* Info */}
        <View style={styles.info}>
          <View style={styles.nameRow}>
            <Text style={[styles.name, { color: colors.text }]} numberOfLines={1}>
              {item.name}
            </Text>
            {erineCard && (
              <View style={[styles.erineBadge, { backgroundColor: colors.primary }]}>
                <Text style={styles.erineBadgeText}>OSHI</Text>
              </View>
            )}
          </View>
          <Text style={[styles.gen, { color: colors.textMuted }]}>{item.generation || 'JKT48 Member'}</Text>
          <View style={styles.dateRow}>
            <MaterialCommunityIcons name="calendar-heart" size={12} color={colors.primary} />
            <Text style={[styles.date, { color: colors.primary }]}>{formatDate(item.date)}</Text>
          </View>
        </View>

        {/* Days badge */}
        <View style={[
          styles.daysBadge, 
          { backgroundColor: colors.bgCardLight },
          item.is_today && { backgroundColor: '#EF444420', borderColor: '#EF4444' }
        ]}>
          {item.is_today ? (
            <Text style={[styles.todayText, { color: '#EF4444' }]}>HARI INI!</Text>
          ) : (
            <>
              <Text style={[styles.daysNum, { color: colors.text }]}>{item.days_until || '?'}</Text>
              <Text style={[styles.daysLabel, { color: colors.textMuted }]}>hari lagi</Text>
            </>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginHorizontal: SPACING.md,
    marginBottom: SPACING.sm,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
  },
  erineGlow: {
    shadowColor: '#c9a66b',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
    borderWidth: 1.5,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    gap: 12,
  },
  iconWrap: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: { flex: 1 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  name: { fontSize: 15, ...FONTS.bold },
  erineBadge: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: RADIUS.sm },
  erineBadgeText: { color: '#fff', fontSize: 8, ...FONTS.black },
  gen: { fontSize: 11, marginTop: 1 },
  dateRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 },
  date: { fontSize: 11, ...FONTS.medium },
  daysBadge: {
    minWidth: 60,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: RADIUS.md,
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderWidth: 0.5,
    borderColor: 'rgba(0,0,0,0.05)',
  },
  daysNum: { fontSize: 16, ...FONTS.bold },
  daysLabel: { fontSize: 9, textTransform: 'uppercase' },
  todayText: { fontSize: 10, ...FONTS.black },
});
