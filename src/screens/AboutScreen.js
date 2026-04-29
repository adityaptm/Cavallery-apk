// src/screens/AboutScreen.js
import React from 'react';
import { View, Text, StyleSheet, ScrollView, Linking, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Image } from 'expo-image';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import BackgroundPattern from '../components/BackgroundPattern';
import { SPACING, FONTS, RADIUS, SIZES } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';

const LOGO = 'https://cavallery.id/wp-content/uploads/2025/08/cava.jpg';
const ERINE_IMG = 'https://cavallery.id/wp-content/uploads/2026/04/erine-passion.webp';
const JOIN_URL = 'https://docs.google.com/forms/u/0/d/e/1FAIpQLSeOs9IDpoOzifnSgBGFvj74MSbyGb7gu_r6ntG5fjV0znVLkQ/closedform';

const MISI = [
  { icon: 'shield-star', title: 'Loyalitas Tanpa Batas', desc: 'Mendukung Erine di setiap momen dengan sepenuh hati.' },
  { icon: 'heart-multiple', title: 'Solidaritas Penggemar', desc: 'Membangun komunitas yang hangat dan saling mendukung.' },
  { icon: 'creation', title: 'Dukungan Kreatif', desc: 'Menghasilkan konten & proyek kreatif untuk Erine.' },
  { icon: 'star-shooting', title: 'Energi Positif', desc: 'Menjadi sumber semangat terbaik bagi sang idola.' },
];

export default function AboutScreen() {
  const { colors, isDarkMode } = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <BackgroundPattern>
      <ScrollView
        style={{ paddingTop: insets.top }}
        contentContainerStyle={{ paddingBottom: insets.bottom + 90 }}
        showsVerticalScrollIndicator={false}
      >
        <LinearGradient
          colors={isDarkMode ? ['#2D1800', '#1a1208'] : ['#F4EDE2', '#FAF6F0']}
          style={styles.hero}
        >
          <Image source={{ uri: LOGO }} style={styles.logo} />
          <Text style={[styles.heroTitle, { color: colors.text }]}>Tentang Cavallery</Text>
          <Text style={[styles.heroSub, { color: colors.primary }]}>Fanbase of Catherina Vallencia</Text>
          <Text style={[styles.heroCopy, { color: colors.textSecondary }]}>
            Cavallery adalah fanbase utama dari Catherina Vallencia, member inti dari Team Passion.
          </Text>
        </LinearGradient>

        <View style={styles.content}>
          <View style={[styles.card, { backgroundColor: colors.bgCard, borderColor: colors.borderLight }]}>
            <View style={styles.cardHeader}>
              <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.cardIconBg}>
                <MaterialCommunityIcons name="horse-variant" size={20} color="#fff" />
              </LinearGradient>
              <Text style={[styles.cardTitle, { color: colors.text }]}>Filosofi Cavallery</Text>
            </View>
            <Text style={[styles.cardBody, { color: colors.textSecondary }]}>
              Nama <Text style={{ color: colors.primary, ...FONTS.bold }}>Cavallery</Text> merupakan singkatan kreatif dari nama panggilan Erine, sekaligus plesetan dari kata kavaleri pasukan berkuda yang melambangkan kekuatan dan kesetiaan.
            </Text>
            <Text style={[styles.cardBody, { color: colors.textSecondary, marginTop: 10 }]}>
              Layaknya kavaleri, kami adalah barisan pelindung Erine, selalu siap mendukungnya di setiap langkah perjuangannya. Kuda juga merujuk pada pion unik dalam permainan catur, selaras dengan jikoshoukai Erine yang menyebutkan <Text style={{ color: colors.primary, ...FONTS.bold }}>"checkmate"</Text> sebuah simbol kemenangan dalam strategi.
            </Text>
            
            <View style={styles.ctaBox}>
              <Text style={[styles.ctaText, { color: colors.text }]}>Ingin menjadi bagian dari pasukan setia Erine?</Text>
              <TouchableOpacity
                style={[styles.joinBtn, { backgroundColor: colors.primary }]}
                onPress={() => Linking.openURL(JOIN_URL)}
              >
                <MaterialCommunityIcons name="account-plus" size={20} color="#fff" />
                <Text style={styles.joinBtnText}>Join Us!</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={[styles.card, { backgroundColor: colors.bgCard, borderColor: colors.borderLight }]}>
            <View style={styles.cardHeader}>
              <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.cardIconBg}>
                <MaterialCommunityIcons name="flag-checkered" size={20} color="#fff" />
              </LinearGradient>
              <Text style={[styles.cardTitle, { color: colors.text }]}>Misi Kami</Text>
            </View>
            {MISI.map((m, i) => (
              <View key={i}>
                {i > 0 && <View style={[styles.divider, { backgroundColor: colors.borderLight }]} />}
                <View style={styles.misiRow}>
                  <View style={[styles.misiIcon, { backgroundColor: colors.primary + '22' }]}>
                    <MaterialCommunityIcons name={m.icon} size={18} color={colors.primary} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.misiTitle, { color: colors.text }]}>{m.title}</Text>
                    <Text style={[styles.misiDesc, { color: colors.textMuted }]}>{m.desc}</Text>
                  </View>
                </View>
              </View>
            ))}
          </View>

          {/* ── Erine Profile Card (Vertical List) ────────────────── */}
          <View style={[styles.card, { backgroundColor: colors.bgCard, borderColor: colors.borderLight }]}>
            <View style={styles.cardHeader}>
              <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.cardIconBg}>
                <MaterialCommunityIcons name="account-star" size={20} color="#fff" />
              </LinearGradient>
              <Text style={[styles.cardTitle, { color: colors.text }]}>Profil Erine</Text>
            </View>
            
            <View style={styles.erineHeroWrap}>
               <Image source={{ uri: ERINE_IMG }} style={styles.erineHeroImg} />
               <View style={styles.erineHeroContent}>
                  <Text style={[styles.erineName, { color: colors.text }]}>Catherina Vallencia</Text>
                  <View style={styles.erineBadge}>
                    <MaterialCommunityIcons name="fire" size={12} color={colors.primary} />
                    <Text style={[styles.erineBadgeTxt, { color: colors.primary }]}>Team Passion</Text>
                  </View>
               </View>
            </View>

            <View style={styles.erineBioList}>
              {[
                { icon: 'cake-variant', label: 'Ulang Tahun', val: '21 Agustus 2007 (Usia 18)' },
                { icon: 'map-marker', label: 'Kota Asal', val: 'Bekasi, Jawa Barat, Indonesia' },
                { icon: 'human-male-height', label: 'Tinggi Badan', val: '163 cm' },
                { icon: 'heart-pulse', label: 'Golongan Darah', val: 'B' },
                { icon: 'star-circle', label: 'Zodiak', val: 'Leo' },
              ].map((b, i) => (
                <View key={i} style={[styles.erineBioItem, i < 4 && { borderBottomWidth: 0.5, borderBottomColor: colors.borderLight }]}>
                  <View style={[styles.erineBioIcon, { backgroundColor: colors.primary + '12' }]}>
                    <MaterialCommunityIcons name={b.icon} size={15} color={colors.primary} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.erineBioLabel, { color: colors.textMuted }]}>{b.label}</Text>
                    <Text style={[styles.erineBioVal, { color: colors.text }]}>{b.val}</Text>
                  </View>
                </View>
              ))}
            </View>

            <LinearGradient colors={[colors.primary + '15', 'transparent']} style={styles.jikoBox}>
              <Text style={[styles.jikoTxt, { color: colors.textSecondary }]}>
                "Hadir dengan seribu kejutan, Checkmate! Siap memenangkan hatimu."
              </Text>
            </LinearGradient>
          </View>

          <View style={[styles.card, { backgroundColor: colors.bgCard, borderColor: colors.borderLight }]}>
            <View style={styles.cardHeader}>
              <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.cardIconBg}>
                <MaterialCommunityIcons name="link-box-variant" size={20} color="#fff" />
              </LinearGradient>
              <Text style={[styles.cardTitle, { color: colors.text }]}>Tautan Resmi</Text>
            </View>
            {[
              { icon: 'history', label: "Cavallery's Kaleidoscope", url: 'https://cavallery.id/cavallerys-kaleidoscope/' },
              { icon: 'account-group', label: 'Struktur Organisasi', url: 'https://cavallery.id/cavallery-structure/' },
              { icon: 'book-open-variant', label: 'Filosofi Cavallery', url: 'https://cavallery.id/cavallery-filosofy/' },
              { icon: 'gamepad-variant', label: 'Gamerine', url: 'https://cavallery.id/gamerine/' },
              { icon: 'notebook-edit', label: 'Journal #MemoRine', url: 'https://cavallery.id/journal-memorine/' },
              { icon: 'link-variant', label: 'Linktree Resmi', url: 'https://linktr.ee/cavallery' },
            ].map((l, i) => (
              <TouchableOpacity key={i} style={styles.linkRow} onPress={() => Linking.openURL(l.url)}>
                <MaterialCommunityIcons name={l.icon} size={18} color={colors.primary} />
                <Text style={[styles.linkLabel, { color: colors.text }]}>{l.label}</Text>
                <MaterialCommunityIcons name="open-in-new" size={14} color={colors.textMuted} />
              </TouchableOpacity>
            ))}
          </View>

          <View style={[styles.card, { backgroundColor: colors.bgCard, borderColor: colors.borderLight }]}>
            <View style={styles.cardHeader}>
              <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.cardIconBg}>
                <MaterialCommunityIcons name="share-variant" size={20} color="#fff" />
              </LinearGradient>
              <Text style={[styles.cardTitle, { color: colors.text }]}>Media Sosial Cavallery</Text>
            </View>
            {[
              { icon: 'twitter', label: '@CavalleryID', url: 'https://x.com/CavalleryID', color: '#1DA1F2' },
              { icon: 'instagram', label: '@cavalleryid', url: 'https://www.instagram.com/cavalleryid?igsh=ZDhvcm83MmI2NnVl', color: '#E1306C' },
              { icon: 'television-play', label: '@cavalleryid', url: 'https://www.tiktok.com/@cavalleryid', color: '#000000' },
              { icon: 'whatsapp', label: 'WhatsApp Channel', url: 'https://www.whatsapp.com/channel/0029VbAQsPj35fLwVgznp12S', color: '#25D366' },
            ].map((s, i) => (
              <TouchableOpacity key={i} style={styles.socialRow} onPress={() => Linking.openURL(s.url)}>
                <View style={[styles.socialIconCircle, { backgroundColor: (s.color || colors.primary) + '22' }]}>
                  <MaterialCommunityIcons name={s.icon} size={20} color={s.color || colors.primary} />
                </View>
                <Text style={[styles.socialLabel, { color: colors.text }]}>{s.label}</Text>
                <MaterialCommunityIcons name="chevron-right" size={18} color={colors.textMuted} />
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <Text style={[styles.footer, { color: colors.textMuted }]}>
          Developed by Cavallery Operation Team{'\n'}© 2026 Cavallery ID. All Right Reserved.
        </Text>
      </ScrollView>
    </BackgroundPattern>
  );
}

const styles = StyleSheet.create({
  hero: { alignItems: 'center', paddingTop: 40, paddingBottom: 40, paddingHorizontal: SPACING.md },
  logo: { width: 90, height: 90, borderRadius: 45, marginBottom: 16 },
  heroTitle: { fontSize: 26, ...FONTS.black },
  heroSub: { fontSize: 14, ...FONTS.semibold, marginTop: 4 },
  heroCopy: { fontSize: 13, textAlign: 'center', marginTop: 8, lineHeight: 20 },
  content: { padding: SPACING.md, gap: SPACING.md },
  card: { borderRadius: RADIUS.lg, borderWidth: 1, padding: SPACING.md },
  cardHeader: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: SPACING.md },
  cardIconBg: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  cardTitle: { fontSize: 17, ...FONTS.bold },
  cardBody: { fontSize: 13, lineHeight: 22, textAlign: 'justify' },
  divider: { height: 1, marginVertical: SPACING.sm },
  misiRow: { flexDirection: 'row', gap: 12, alignItems: 'flex-start', paddingVertical: 8 },
  misiIcon: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
  misiTitle: { fontSize: 14, ...FONTS.bold },
  misiDesc: { fontSize: 12, marginTop: 2 },
  
  // Vertical Profile styles
  erineHeroWrap: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 16 },
  erineHeroImg: { width: 70, height: 70, borderRadius: 35 },
  erineHeroContent: { flex: 1 },
  erineName: { fontSize: 18, ...FONTS.bold },
  erineBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 },
  erineBadgeTxt: { fontSize: 12, ...FONTS.semibold },
  erineBioList: { marginBottom: 12 },
  erineBioItem: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10 },
  erineBioIcon: { width: 30, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  erineBioLabel: { fontSize: 9, textTransform: 'uppercase', letterSpacing: 0.5 },
  erineBioVal: { fontSize: 13, ...FONTS.semibold, marginTop: 1 },
  
  linkRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 10, borderBottomWidth: 0.5, borderBottomColor: 'rgba(0,0,0,0.06)' },
  linkLabel: { flex: 1, fontSize: 13 },
  socialRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 10 },
  socialIconCircle: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  socialLabel: { flex: 1, fontSize: 14 },
  footer: { textAlign: 'center', fontSize: 11, padding: SPACING.lg, lineHeight: 18 },
  ctaBox: { marginTop: 20, alignItems: 'center', gap: 12, padding: 16, backgroundColor: 'rgba(0,0,0,0.02)', borderRadius: RADIUS.md },
  ctaText: { fontSize: 13, ...FONTS.bold, textAlign: 'center' },
  joinBtn: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 20, paddingVertical: 10, borderRadius: RADIUS.full },
  joinBtnText: { color: '#fff', fontSize: 14, ...FONTS.bold },
  jikoBox: { borderRadius: RADIUS.md, padding: 10, marginTop: 4 },
  jikoTxt: { fontSize: 11, fontStyle: 'italic', lineHeight: 18, textAlign: 'center' },
});
