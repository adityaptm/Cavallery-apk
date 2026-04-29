// src/screens/HomeScreen.js
import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  View, Text, StyleSheet, ScrollView, RefreshControl,
  TouchableOpacity, StatusBar, Dimensions, Linking, Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Image } from 'expo-image';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import LiveBanner from '../components/LiveBanner';
import NewsCard from '../components/NewsCard';
import TheaterCard from '../components/TheaterCard';
import BackgroundPattern from '../components/BackgroundPattern';
import { fetchLive, fetchNews, fetchTheater, isErine } from '../api/jkt48Api';
import { SPACING, FONTS, RADIUS, SIZES } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';

const { width } = Dimensions.get('window');

const CAVALLERY_LOGO = 'https://cavallery.id/wp-content/uploads/2025/08/cava.jpg';
const ERINE_HERO    = 'https://cavallery.id/wp-content/uploads/2026/04/erine-passion.webp';

const SHOWROOM_SVG = 'https://cavallery.id/wp-content/uploads/2025/05/image2vector-2.svg';
const IDN_SVG      = 'https://cavallery.id/wp-content/uploads/2025/05/image2vector-1.svg';
const TIKTOK_SVG   = 'https://cavallery.id/wp-content/uploads/2025/05/logo-tiktok-svgrepo-com.svg';

// ─── Social links ─────────────────────────────────────────────────────────────
const ERINE_SOCIALS = [
  { icon: 'twitter', label: 'X', handle: '@CErine_JKT48', url: 'https://x.com/CErine_JKT48', color: '#1DA1F2' },
  { icon: 'instagram', label: 'Instagram', handle: '@jkt48.erine', url: 'https://www.instagram.com/jkt48.erine/', color: '#E1306C' },
  { icon: 'at', label: 'Threads', handle: '@jkt48.erine', url: 'https://www.threads.com/@jkt48.erine', color: '#000000', dynamicColor: true },
  { isSvg: true, svg: TIKTOK_SVG, label: 'TikTok', handle: '@jkt48.erine_', url: 'https://www.tiktok.com/@jkt48.erine_', color: '#FFFFFF' },
  { isSvg: true, svg: SHOWROOM_SVG, label: 'Showroom', handle: 'JKT48_Erine', url: 'https://www.showroom-live.com/r/JKT48_Erine', color: '#000000' },
  { isSvg: true, svg: IDN_SVG, label: 'IDN Live', handle: 'jkt48_erine', url: 'https://www.idn.app/jkt48_erine', color: '#FFFFFF' },
];

const CAV_SOCIALS = [
  { icon: 'twitter', label: 'X Official', handle: '@CavalleryID', url: 'https://x.com/CavalleryID', color: '#1DA1F2' },
  { icon: 'instagram', label: 'Instagram', handle: '@cavalleryid', url: 'https://www.instagram.com/cavalleryid?igsh=ZDhvcm83MmI2NnVl', color: '#E1306C' },
  { isSvg: true, svg: TIKTOK_SVG, label: 'TikTok', handle: '@cavalleryid', url: 'https://www.tiktok.com/@cavalleryid?is_from_webapp=1&sender_device=pc', color: '#FFFFFF' },
  { icon: 'whatsapp', label: 'WhatsApp Channel', handle: 'Cavallery ID', url: 'https://www.whatsapp.com/channel/0029VbAQsPj35fLwVgznp12S', color: '#25D366' },
];

const QUICK_LINKS = [
  { icon: 'calendar-clock', label: 'Jadwal\nTeater', screen: 'Schedule', color: '#c9a66b' },
  { icon: 'newspaper-variant', label: 'Berita\nJKT48', screen: 'News', color: '#E1306C' },
  { icon: 'image-multiple', label: 'Galeri\nFoto', screen: 'Gallery', color: '#39C05E' },
  { icon: 'storefront', label: 'Toko\nMerch', screen: 'Merch', color: '#1DA1F2' },
];

function SectionHeader({ title, icon, onMore, colors }) {
  return (
    <View style={styles.sectionRow}>
      <View style={styles.sectionLeft}>
        <MaterialCommunityIcons name={icon} size={18} color={colors.primary} />
        <Text style={[styles.sectionTitle, { color: colors.text }]}>{title}</Text>
      </View>
      {onMore && (
        <TouchableOpacity onPress={onMore} style={[styles.moreBtn, { borderColor: colors.borderLight }]}>
          <Text style={[styles.moreTxt, { color: colors.primary }]}>Lihat Semua</Text>
          <MaterialCommunityIcons name="chevron-right" size={14} color={colors.primary} />
        </TouchableOpacity>
      )}
    </View>
  );
}

function SocialPill({ icon, isSvg, svg, handle, url, color, colors, dynamicColor, isDarkMode }) {
  const iconColor = isSvg ? null : (dynamicColor ? (isDarkMode ? '#FFFFFF' : '#000000') : color);
  const bgColor = isSvg ? color : (dynamicColor ? (isDarkMode ? '#FFFFFF33' : '#00000015') : color + '15');
  
  return (
    <TouchableOpacity
      style={[styles.socialPill, { backgroundColor: colors.bgCard, borderColor: colors.borderLight }]}
      onPress={() => Linking.openURL(url)}
      activeOpacity={0.7}
    >
      <View style={[styles.socialIcon, { backgroundColor: bgColor }]}>
        {isSvg ? (
          <Image source={{ uri: svg }} style={{ width: 18, height: 18 }} contentFit="contain" />
        ) : (
          <MaterialCommunityIcons name={icon} size={20} color={iconColor} />
        )}
      </View>
      <Text style={[styles.socialHandle, { color: colors.textSecondary }]} numberOfLines={1}>{handle}</Text>
      <MaterialCommunityIcons name="open-in-new" size={12} color={colors.textMuted} />
    </TouchableOpacity>
  );
}

export default function HomeScreen({ navigation }) {
  const { colors, toggleTheme, isDarkMode } = useTheme();
  const insets = useSafeAreaInsets();
  const [live, setLive] = useState(null);
  const [news, setNews] = useState([]);
  const [theater, setTheater] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const scrollY = useRef(new Animated.Value(0)).current;

  const headerBg = scrollY.interpolate({
    inputRange: [0, 80],
    outputRange: ['transparent', colors.bg],
    extrapolate: 'clamp',
  });

  const load = useCallback(async () => {
    try {
      const [liveData, newsData, theaterData] = await Promise.all([
        fetchLive(),
        fetchNews(),
        fetchTheater(),
      ]);
      const erineLive = Array.isArray(liveData) ? liveData.find(l => isErine(l.name)) : null;
      setLive(erineLive || null);
      setNews(newsData.slice(0, 4));
      setTheater(theaterData.filter(t =>
        (t.lineup || t.members || []).some(m => isErine(typeof m === 'object' ? m.name : m))
      ).slice(0, 3));
    } catch (e) {
      console.warn(e);
    } finally {
      setRefreshing(false);
    }
  }, []);

  useEffect(() => { load(); }, []);
  const onRefresh = () => { setRefreshing(true); load(); };

  const bioItems = [
    { icon: 'account-details-outline', label: 'Nama Asli', val: 'Catherina Vallencia Kurniawan' },
    { icon: 'cake-variant', label: 'Ulang Tahun', val: '21 Agustus 2007 (Usia 18)' },
    { icon: 'map-marker', label: 'Kota Asal', val: 'Bekasi, Jawa Barat, Indonesia' },
    { icon: 'human-male-height', label: 'Tinggi Badan', val: '163 cm' },
    { icon: 'heart-pulse', label: 'Golongan Darah', val: 'B' },
    { icon: 'star-circle', label: 'Zodiak', val: 'Leo' },
    { icon: 'account-group', label: 'Tim', val: 'Passion' },
  ];

  return (
    <BackgroundPattern>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} translucent backgroundColor="transparent" />

      <Animated.View style={[styles.floatingHeader, { paddingTop: insets.top + 8, backgroundColor: headerBg }]}>
        <View style={styles.headerInner}>
          <View style={styles.headerLeft}>
            <Image source={{ uri: CAVALLERY_LOGO }} style={styles.headerLogo} />
            <View>
              <Text style={[styles.headerTitle, { color: colors.text }]}>Cavallery ID</Text>
              <Text style={[styles.headerSub, { color: colors.textMuted }]}>Fanbase of Catherina Vallencia</Text>
            </View>
          </View>
          <TouchableOpacity onPress={toggleTheme} style={[styles.themeBtn, { backgroundColor: colors.bgCard, borderColor: colors.borderLight }]}>
            <MaterialCommunityIcons name={isDarkMode ? 'weather-sunny' : 'weather-night'} size={20} color={colors.primary} />
          </TouchableOpacity>
        </View>
      </Animated.View>

      <Animated.ScrollView
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], { useNativeDriver: false })}
        scrollEventThrottle={16}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} colors={[colors.primary]} />}
        contentContainerStyle={{ paddingTop: insets.top + 60, paddingBottom: insets.bottom + 90 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.heroWrap}>
          <Image source={{ uri: ERINE_HERO }} style={styles.heroImg} contentFit="cover" />
          <LinearGradient colors={['transparent', colors.bg]} style={styles.heroGrad} />
          <View style={styles.heroBadge}>
            <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.heroBadgeGrad}>
              <MaterialCommunityIcons name="fire" size={14} color="#fff" style={{ marginRight: 4 }} />
              <Text style={styles.heroBadgeText}>Team Passion</Text>
            </LinearGradient>
          </View>
          <View style={styles.heroText}>
            <Text style={[styles.heroName, { color: colors.text }]}>Catherina{'\n'}Vallencia</Text>
            <Text style={[styles.heroNick, { color: colors.primary }]}>✦  Erine  ✦</Text>
          </View>
        </View>

        {/* ── Erine Biodata Card (Vertical List) ────────────────── */}
        <View style={[styles.bioCard, { backgroundColor: colors.bgCard, borderColor: colors.borderLight }]}>
          <View style={styles.bioHeader}>
             <MaterialCommunityIcons name="card-account-details-star" size={20} color={colors.primary} />
             <Text style={[styles.bioHeaderTitle, { color: colors.text }]}>Profil Lengkap Erine</Text>
          </View>
          
          <View style={styles.bioList}>
            {bioItems.map((b, i) => (
              <View key={i} style={[styles.bioListItem, i < bioItems.length - 1 && { borderBottomWidth: 0.5, borderBottomColor: colors.borderLight }]}>
                <View style={[styles.bioIconCircle, { backgroundColor: colors.primary + '12' }]}>
                  <MaterialCommunityIcons name={b.icon} size={16} color={colors.primary} />
                </View>
                <View style={styles.bioItemText}>
                  <Text style={[styles.bioItemLabel, { color: colors.textMuted }]}>{b.label}</Text>
                  <Text style={[styles.bioItemVal, { color: colors.text }]}>{b.val}</Text>
                </View>
              </View>
            ))}
          </View>

          <LinearGradient colors={[colors.primary + '18', colors.primary + '06']} style={styles.jikoBox}>
            <MaterialCommunityIcons name="format-quote-open" size={18} color={colors.primary} />
            <Text style={[styles.jikoText, { color: colors.textSecondary }]}>
              "Hadir dengan seribu kejutan, Checkmate! Siap memenangkan hatimu."
            </Text>
          </LinearGradient>
        </View>

        {live && (
          <View style={styles.sectionWrap}>
            <SectionHeader title="Sedang Live" icon="broadcast" colors={colors} />
            <LiveBanner item={live} />
          </View>
        )}

        <View style={styles.sectionWrap}>
          <SectionHeader title="Menu Utama" icon="apps" colors={colors} />
          <View style={styles.quickGrid}>
            {QUICK_LINKS.map((q, i) => (
              <TouchableOpacity
                key={i}
                style={[styles.quickCard, { backgroundColor: colors.bgCard, borderColor: colors.borderLight }]}
                onPress={() => navigation.navigate(q.screen)}
                activeOpacity={0.8}
              >
                <LinearGradient colors={[q.color + '22', q.color + '06']} style={styles.quickIconBg}>
                  <MaterialCommunityIcons name={q.icon} size={26} color={q.color} />
                </LinearGradient>
                <Text style={[styles.quickLabel, { color: colors.textSecondary }]}>{q.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {theater.length > 0 && (
          <View style={styles.sectionWrap}>
            <SectionHeader title="Jadwal Erine" icon="calendar-star" onMore={() => navigation.navigate('Schedule')} colors={colors} />
            {theater.map((item, i) => (
              <TheaterCard key={i} item={item} isErineShow />
            ))}
          </View>
        )}

        {news.length > 0 && (
          <View style={styles.sectionWrap}>
            <SectionHeader title="Berita JKT48" icon="newspaper-variant" onMore={() => navigation.navigate('News')} colors={colors} />
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingLeft: SPACING.md, gap: SPACING.sm }}>
              {news.map((item, i) => (
                <NewsCard key={i} item={item} />
              ))}
            </ScrollView>
          </View>
        )}

        <View style={styles.sectionWrap}>
          <SectionHeader title="Media Sosial Erine" icon="account-star" colors={colors} />
          <View style={styles.socialList}>
            {ERINE_SOCIALS.map((s, i) => (
              <SocialPill key={i} {...s} colors={colors} isDarkMode={isDarkMode} />
            ))}
          </View>
        </View>

        <View style={styles.sectionWrap}>
          <SectionHeader title="Media Sosial Cavallery" icon="shield-star" colors={colors} />
          <View style={styles.socialList}>
            {CAV_SOCIALS.map((s, i) => (
              <SocialPill key={i} {...s} colors={colors} isDarkMode={isDarkMode} />
            ))}
          </View>
        </View>

        <View style={styles.sectionWrap}>
          <SectionHeader title="Tentang Cavallery" icon="information-outline" onMore={() => navigation.navigate('About')} colors={colors} />
          <LinearGradient colors={[colors.bgCard, colors.bgCardLight]} style={[styles.aboutCard, { borderColor: colors.borderLight }]}>
            <Image source={{ uri: CAVALLERY_LOGO }} style={styles.aboutLogo} />
            <Text style={[styles.aboutTitle, { color: colors.text }]}>Cavallery</Text>
            <Text style={[styles.aboutSub, { color: colors.primary }]}>Fanbase of Catherina Vallencia</Text>
            <Text style={[styles.aboutBody, { color: colors.textSecondary }]}>
              Cavallery adalah fanbase utama dari Catherina Vallencia, member inti dari Team Passion. Nama Cavallery merupakan singkatan kreatif dari nama panggilan Erine, sekaligus plesetan dari kata kavaleri pasukan berkuda yang melambangkan kekuatan dan kesetiaan.
            </Text>
            <View style={styles.aboutStats}>
              {[
                { val: '2023', label: 'Berdiri' },
                { val: 'Passion', label: 'Tim Erine' },
                { val: '500+', label: 'Anggota' },
              ].map((s, i) => (
                <View key={i} style={styles.aboutStat}>
                  <Text style={[styles.aboutStatVal, { color: colors.primary }]}>{s.val}</Text>
                  <Text style={[styles.aboutStatLabel, { color: colors.textMuted }]}>{s.label}</Text>
                </View>
              ))}
            </View>
          </LinearGradient>
        </View>

        <Text style={[styles.footer, { color: colors.textMuted }]}>
          Developed by Cavallery Operation Team{'\n'}© 2026 Cavallery ID. All Right Reserved.
        </Text>
      </Animated.ScrollView>
    </BackgroundPattern>
  );
}

const styles = StyleSheet.create({
  floatingHeader: { position: 'absolute', top: 0, left: 0, right: 0, zIndex: 99, paddingHorizontal: SPACING.md, paddingBottom: 10 },
  headerInner: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  headerLogo: { width: 36, height: 36, borderRadius: 18 },
  headerTitle: { fontSize: 16, ...FONTS.bold },
  headerSub: { fontSize: 10 },
  themeBtn: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', borderWidth: 1 },
  heroWrap: { height: 320, position: 'relative', marginBottom: -20 },
  heroImg: { width: '100%', height: '100%' },
  heroGrad: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 200 },
  heroBadge: { position: 'absolute', top: 16, right: 16 },
  heroBadgeGrad: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 5, borderRadius: RADIUS.full },
  heroBadgeText: { color: '#fff', fontSize: 11, ...FONTS.bold },
  heroText: { position: 'absolute', bottom: 30, left: SPACING.md },
  heroName: { fontSize: 32, ...FONTS.black, lineHeight: 36, textShadowColor: 'rgba(0,0,0,0.5)', textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 4 },
  heroNick: { fontSize: 16, ...FONTS.semibold, marginTop: 4 },
  
  // Bio card list version
  bioCard: { marginHorizontal: SPACING.md, borderRadius: RADIUS.lg, borderWidth: 1, padding: SPACING.md, marginBottom: SPACING.sm },
  bioHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 16, borderBottomWidth: 1, borderBottomColor: 'rgba(0,0,0,0.05)', paddingBottom: 10 },
  bioHeaderTitle: { fontSize: 16, ...FONTS.bold },
  bioList: { gap: 0 },
  bioListItem: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10 },
  bioIconCircle: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
  bioItemText: { flex: 1 },
  bioItemLabel: { fontSize: 9, textTransform: 'uppercase', letterSpacing: 0.5 },
  bioItemVal: { fontSize: 13, ...FONTS.semibold, marginTop: 1 },
  
  jikoBox: { borderRadius: RADIUS.md, padding: SPACING.sm, flexDirection: 'row', gap: 6, alignItems: 'flex-start', marginTop: 12 },
  jikoText: { flex: 1, fontSize: 11, fontStyle: 'italic', lineHeight: 16 },
  
  sectionWrap: { paddingHorizontal: SPACING.md, marginBottom: SPACING.lg },
  sectionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: SPACING.sm },
  sectionLeft: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  sectionTitle: { fontSize: 17, ...FONTS.bold },
  moreBtn: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 4, borderRadius: RADIUS.full, borderWidth: 1, gap: 2 },
  moreTxt: { fontSize: 11, ...FONTS.semibold },
  quickGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  quickCard: { width: (SIZES.width - SPACING.md * 2 - SPACING.sm * 3) / 4, borderRadius: RADIUS.lg, borderWidth: 1, alignItems: 'center', paddingVertical: 14, gap: 6 },
  quickIconBg: { width: 46, height: 46, borderRadius: 23, alignItems: 'center', justifyContent: 'center' },
  quickLabel: { fontSize: 10, textAlign: 'center', lineHeight: 14 },
  socialList: { gap: SPACING.sm },
  socialPill: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 12, borderRadius: RADIUS.md, borderWidth: 1 },
  socialIcon: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
  socialHandle: { flex: 1, fontSize: 13, ...FONTS.medium },
  aboutCard: { borderRadius: RADIUS.lg, borderWidth: 1, padding: SPACING.lg, alignItems: 'center' },
  aboutLogo: { width: 72, height: 72, borderRadius: 36, marginBottom: 12 },
  aboutTitle: { fontSize: 22, ...FONTS.black },
  aboutSub: { fontSize: 13, marginBottom: 12 },
  aboutBody: { fontSize: 13, lineHeight: 22, textAlign: 'center', marginBottom: SPACING.md },
  aboutStats: { flexDirection: 'row', gap: SPACING.xl },
  aboutStat: { alignItems: 'center' },
  aboutStatVal: { fontSize: 18, ...FONTS.bold },
  aboutStatLabel: { fontSize: 10 },
  footer: { textAlign: 'center', fontSize: 11, paddingBottom: 10, lineHeight: 18 },
});
