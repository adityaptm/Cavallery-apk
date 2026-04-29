// src/screens/NewsScreen.js
import React, { useState, useEffect, useCallback } from 'react';
import {
  View, Text, StyleSheet, FlatList, RefreshControl,
  TouchableOpacity, Linking, StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Image } from 'expo-image';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import BackgroundPattern from '../components/BackgroundPattern';
import { fetchNews } from '../api/jkt48Api';
import { SPACING, FONTS, RADIUS } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';

const PLACEHOLDER = 'https://via.placeholder.com/600x300/2a1f12/c9a66b?text=Berita+JKT48';

function NewsItem({ item, colors }) {
  const date = item.date ? new Date(item.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
  return (
    <TouchableOpacity
      style={[styles.newsCard, { backgroundColor: colors.bgCard, borderColor: colors.borderLight }]}
      onPress={() => item.url && Linking.openURL(item.url)}
      activeOpacity={0.85}
    >
      <Image
        source={{ uri: item.background_image || item.image || PLACEHOLDER }}
        style={styles.newsImg}
        contentFit="cover"
        transition={300}
      />
      <View style={styles.newsBody}>
        <View style={styles.newsMeta}>
          <View style={[styles.catBadge, { backgroundColor: colors.primary + '22', borderColor: colors.primary + '44' }]}>
            <Text style={[styles.catTxt, { color: colors.primary }]}>{item.category || 'Berita'}</Text>
          </View>
          <Text style={[styles.dateTxt, { color: colors.textMuted }]}>{date}</Text>
        </View>
        <Text style={[styles.newsTitle, { color: colors.text }]} numberOfLines={2}>{item.title}</Text>
        <View style={styles.readRow}>
          <Text style={[styles.readTxt, { color: colors.primary }]}>Baca Selengkapnya</Text>
          <MaterialCommunityIcons name="arrow-right" size={14} color={colors.primary} />
        </View>
      </View>
    </TouchableOpacity>
  );
}

export default function NewsScreen() {
  const { colors, isDarkMode } = useTheme();
  const insets = useSafeAreaInsets();
  const [news, setNews]           = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading]     = useState(true);

  const load = useCallback(async () => {
    try {
      const data = await fetchNews();
      setNews(data);
    } catch (e) { console.warn(e); }
    finally { setLoading(false); setRefreshing(false); }
  }, []);

  useEffect(() => { load(); }, []);
  const onRefresh = () => { setRefreshing(true); load(); };

  return (
    <BackgroundPattern>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <View style={[styles.root, { paddingTop: insets.top }]}>
        <LinearGradient
          colors={isDarkMode ? ['#2D1800', 'transparent'] : ['#F4EDE2', 'transparent']}
          style={styles.header}
        >
          <View style={styles.headerRow}>
            <MaterialCommunityIcons name="newspaper-variant" size={26} color={colors.primary} />
            <View>
              <Text style={[styles.headerTitle, { color: colors.text }]}>Berita JKT48</Text>
              <Text style={[styles.headerSub, { color: colors.textMuted }]}>Informasi terbaru seputar Erine & JKT48</Text>
            </View>
          </View>
        </LinearGradient>

        <FlatList
          data={news}
          keyExtractor={(_, i) => String(i)}
          renderItem={({ item }) => <NewsItem item={item} colors={colors} />}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} colors={[colors.primary]} />}
          contentContainerStyle={{ padding: SPACING.md, paddingBottom: insets.bottom + 90, gap: SPACING.sm }}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.empty}>
              <MaterialCommunityIcons name="newspaper-variant-outline" size={64} color={colors.borderLight} />
              <Text style={[styles.emptyTxt, { color: colors.textMuted }]}>{loading ? 'Memuat berita...' : 'Belum ada berita tersedia'}</Text>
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
  header: { paddingHorizontal: SPACING.md, paddingVertical: SPACING.md },
  headerRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  headerTitle: { fontSize: 22, ...FONTS.bold },
  headerSub: { fontSize: 12 },
  newsCard: { borderRadius: RADIUS.lg, borderWidth: 1, overflow: 'hidden' },
  newsImg: { width: '100%', height: 180 },
  newsBody: { padding: SPACING.md },
  newsMeta: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  catBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: RADIUS.full, borderWidth: 1 },
  catTxt: { fontSize: 10, ...FONTS.bold },
  dateTxt: { fontSize: 11 },
  newsTitle: { fontSize: 15, ...FONTS.bold, lineHeight: 22, marginBottom: 10 },
  readRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  readTxt: { fontSize: 12, ...FONTS.semibold },
  empty: { alignItems: 'center', marginTop: 80, gap: 12 },
  emptyTxt: { fontSize: 15, textAlign: 'center' },
  footer: { textAlign: 'center', fontSize: 10 },
});
