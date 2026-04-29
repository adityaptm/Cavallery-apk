// src/screens/ScheduleScreen.js
import React, { useState, useEffect, useCallback } from 'react';
import {
  View, Text, StyleSheet, FlatList, RefreshControl,
  TouchableOpacity, StatusBar, Linking,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import BackgroundPattern from '../components/BackgroundPattern';
import { fetchTheater, isErine } from '../api/jkt48Api';
import { SPACING, FONTS, RADIUS } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';

const FILTERS = [
  { key: 'all',   icon: 'format-list-bulleted', label: 'Semua' },
  { key: 'erine', icon: 'star-four-points',     label: 'Ada Erine' },
];

function TheaterItem({ item, isErineShow, colors }) {
  const members = item.lineup || item.members || [];
  const date = item.date ? new Date(item.date).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : 'TBA';
  const time = (item.start_time || item.time || '19:00').substring(0, 5);

  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: colors.bgCard, borderColor: isErineShow ? colors.primary : colors.borderLight }, isErineShow && styles.cardErine]}
      onPress={() => (item.url || item.link) && Linking.openURL(item.url || item.link)}
      activeOpacity={0.85}
    >
      <View style={styles.cardTop}>
        <View style={[styles.dateBadge, { backgroundColor: colors.primary + '20' }]}>
          <MaterialCommunityIcons name="calendar" size={12} color={colors.primary} />
          <Text style={[styles.dateTxt, { color: colors.primary }]}>{date}</Text>
        </View>
        <View style={styles.cardTopRight}>
          <View style={[styles.timeBadge, { backgroundColor: colors.bgCardLight }]}>
            <MaterialCommunityIcons name="clock-outline" size={12} color={colors.textMuted} />
            <Text style={[styles.timeTxt, { color: colors.textMuted }]}>{time} WIB</Text>
          </View>
          {isErineShow && (
            <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.erineBadge}>
              <MaterialCommunityIcons name="star-four-points" size={10} color="#fff" />
              <Text style={styles.erineTxt}>ERINE</Text>
            </LinearGradient>
          )}
        </View>
      </View>

      <Text style={[styles.cardTitle, { color: colors.text }]} numberOfLines={2}>{item.title || 'Pertunjukan Teater JKT48'}</Text>
      {item.setlist && (
        <View style={styles.setlistRow}>
          <MaterialCommunityIcons name="music-note" size={13} color={colors.textMuted} />
          <Text style={[styles.setlistTxt, { color: colors.textMuted }]}>{item.setlist}</Text>
        </View>
      )}

      {members.length > 0 && (
        <View style={[styles.memberBox, { backgroundColor: colors.bgCardLight, borderColor: colors.borderLight }]}>
          <View style={styles.memberHeader}>
            <MaterialCommunityIcons name="account-group" size={14} color={colors.primary} />
            <Text style={[styles.memberCount, { color: colors.primary }]}>Member ({members.length})</Text>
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
        <View style={styles.cardFooter}>
          <Text style={[styles.detailTxt, { color: colors.primary }]}>Lihat Detail & Tiket</Text>
          <MaterialCommunityIcons name="open-in-new" size={14} color={colors.primary} />
        </View>
      )}
    </TouchableOpacity>
  );
}

export default function ScheduleScreen() {
  const { colors, isDarkMode } = useTheme();
  const insets = useSafeAreaInsets();
  const [theater, setTheater]     = useState([]);
  const [filter, setFilter]       = useState('all');
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading]     = useState(true);

  const load = useCallback(async () => {
    try {
      const data = await fetchTheater();
      setTheater(data.sort((a, b) => new Date(b.date) - new Date(a.date)));
    } catch (e) { console.warn(e); }
    finally { setLoading(false); setRefreshing(false); }
  }, []);

  useEffect(() => { load(); }, []);
  const onRefresh = () => { setRefreshing(true); load(); };

  const checkErine = (item) => (item.lineup || item.members || []).some(m => isErine(typeof m === 'object' ? m.name : m));
  const erineCount = theater.filter(checkErine).length;
  const filtered = filter === 'erine' ? theater.filter(checkErine) : theater;

  return (
    <BackgroundPattern>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <View style={[styles.root, { paddingTop: insets.top }]}>
        <LinearGradient
          colors={isDarkMode ? ['#2D1800', 'transparent'] : ['#F4EDE2', 'transparent']}
          style={styles.header}
        >
          <View style={styles.headerRow}>
            <MaterialCommunityIcons name="calendar-clock" size={26} color={colors.primary} />
            <View>
              <Text style={[styles.headerTitle, { color: colors.text }]}>Jadwal Teater</Text>
              <Text style={[styles.headerSub, { color: colors.textMuted }]}>{theater.length} jadwal tersedia</Text>
            </View>
          </View>

          <View style={styles.filterRow}>
            {FILTERS.map(f => {
              const active = filter === f.key;
              return (
                <TouchableOpacity
                  key={f.key}
                  style={[styles.filterTab, { borderColor: active ? colors.primary : colors.borderLight, backgroundColor: active ? colors.primary : colors.bgCard }]}
                  onPress={() => setFilter(f.key)}
                  activeOpacity={0.8}
                >
                  <MaterialCommunityIcons name={f.icon} size={15} color={active ? '#fff' : colors.textMuted} />
                  <Text style={[styles.filterTxt, { color: active ? '#fff' : colors.textMuted }]}>
                    {f.label}{f.key === 'erine' ? ` (${erineCount})` : ''}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </LinearGradient>

        <FlatList
          data={filtered}
          keyExtractor={(_, i) => String(i)}
          renderItem={({ item }) => (
            <TheaterItem item={item} isErineShow={checkErine(item)} colors={colors} />
          )}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} colors={[colors.primary]} />}
          contentContainerStyle={{ padding: SPACING.md, paddingBottom: insets.bottom + 90, gap: SPACING.sm }}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.empty}>
              <MaterialCommunityIcons name="calendar-blank-outline" size={64} color={colors.borderLight} />
              <Text style={[styles.emptyTxt, { color: colors.textMuted }]}>{loading ? 'Memuat jadwal...' : 'Tidak ada jadwal tersedia'}</Text>
            </View>
          }
        />
        <Text style={[styles.footer, { color: colors.textMuted, paddingBottom: insets.bottom + 16 }]}>
          Developed by Cavallery Operation Team{'\n'}© 2026 Cavallery ID. All Right Reserved.
        </Text>
      </View>
    </BackgroundPattern>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: { paddingHorizontal: SPACING.md, paddingBottom: SPACING.md, paddingTop: SPACING.sm },
  headerRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: SPACING.sm },
  headerTitle: { fontSize: 22, ...FONTS.bold },
  headerSub: { fontSize: 12 },
  filterRow: { flexDirection: 'row', gap: SPACING.sm },
  filterTab: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, height: 38, borderRadius: RADIUS.md, borderWidth: 1 },
  filterTxt: { fontSize: 13, ...FONTS.semibold },
  card: { borderRadius: RADIUS.lg, borderWidth: 1, padding: SPACING.md },
  cardErine: { borderWidth: 1.5, elevation: 3, shadowColor: '#c9a66b', shadowOpacity: 0.2, shadowRadius: 6, shadowOffset: { width: 0, height: 3 } },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8, gap: 8 },
  dateBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 8, paddingVertical: 4, borderRadius: RADIUS.sm, flex: 1 },
  dateTxt: { fontSize: 11, ...FONTS.semibold },
  cardTopRight: { flexDirection: 'row', alignItems: 'center', gap: 6, flexShrink: 0 },
  timeBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 8, paddingVertical: 4, borderRadius: RADIUS.sm },
  timeTxt: { fontSize: 11 },
  erineBadge: { flexDirection: 'row', alignItems: 'center', gap: 3, paddingHorizontal: 8, paddingVertical: 4, borderRadius: RADIUS.sm },
  erineTxt: { color: '#fff', fontSize: 10, ...FONTS.black },
  cardTitle: { fontSize: 16, ...FONTS.bold, lineHeight: 22, marginBottom: 4 },
  setlistRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 8 },
  setlistTxt: { fontSize: 12 },
  memberBox: { borderRadius: RADIUS.sm, borderWidth: 1, padding: 8, marginTop: 8 },
  memberHeader: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 4 },
  memberCount: { fontSize: 11, ...FONTS.bold },
  memberNames: { fontSize: 12, lineHeight: 18 },
  cardFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', gap: 4, marginTop: 10, paddingTop: 8, borderTopWidth: 0.5, borderTopColor: 'rgba(0,0,0,0.07)' },
  detailTxt: { fontSize: 12, ...FONTS.semibold },
  empty: { alignItems: 'center', marginTop: 80, gap: 12 },
  emptyTxt: { fontSize: 15 },
  footer: { textAlign: 'center', fontSize: 10 },
});
