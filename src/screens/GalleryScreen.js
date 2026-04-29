// src/screens/GalleryScreen.js
import React, { useState } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity,
  Dimensions, StatusBar, Modal, Pressable, RefreshControl,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Image } from 'expo-image';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import BackgroundPattern from '../components/BackgroundPattern';
import { SPACING, FONTS, RADIUS } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';

const { width } = Dimensions.get('window');
const COLS = 3;
const IMG_SIZE = (width - SPACING.md * 2 - SPACING.sm * (COLS - 1)) / COLS;

const GALLERY_DATA = [
  { title: 'Erine — Parine',     date: 'April 2026',    img: 'https://cavallery.id/wp-content/uploads/2026/04/parine.jpg' },
  { title: 'Erine — Miaw Erine', date: 'April 2026',    img: 'https://cavallery.id/wp-content/uploads/2026/04/miaw-erine.jpg' },
  { title: 'Erine — Cerine',     date: 'Februari 2026', img: 'https://cavallery.id/wp-content/uploads/2026/02/cerine.jpg' },
  { title: 'Erine — Cerine 2',   date: 'Februari 2026', img: 'https://cavallery.id/wp-content/uploads/2026/02/cerine-2.jpg' },
  { title: 'Erine — Dies',       date: 'Februari 2026', img: 'https://cavallery.id/wp-content/uploads/2026/02/dies.jpg' },
  { title: 'Erine — VC SO',      date: 'Januari 2026',  img: 'https://cavallery.id/wp-content/uploads/2026/01/vc_so.webp' },
  { title: 'Erine — Larine 2',   date: 'Desember 2025', img: 'https://cavallery.id/wp-content/uploads/2025/12/larine-2.webp' },
];

export default function GalleryScreen() {
  const { colors, isDarkMode } = useTheme();
  const insets = useSafeAreaInsets();
  const [selected, setSelected] = useState(null);
  const [refreshing] = useState(false);

  const renderItem = ({ item, index }) => (
    <TouchableOpacity
      style={[styles.imgWrap, { backgroundColor: colors.bgCardLight }]}
      activeOpacity={0.85}
      onPress={() => setSelected(item)}
    >
      <Image source={{ uri: item.img }} style={styles.img} contentFit="cover" transition={300} />
      <LinearGradient colors={['transparent', 'rgba(0,0,0,0.7)']} style={styles.imgOverlay} />
      <Text style={styles.imgDate} numberOfLines={1}>{item.date}</Text>
    </TouchableOpacity>
  );

  return (
    <BackgroundPattern>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <View style={[styles.root, { paddingTop: insets.top }]}>

        {/* Header */}
        <LinearGradient
          colors={isDarkMode ? ['#2D1800', 'transparent'] : ['#F4EDE2', 'transparent']}
          style={styles.header}
        >
          <View style={styles.headerRow}>
            <MaterialCommunityIcons name="image-multiple" size={26} color={colors.primary} />
            <View>
              <Text style={[styles.headerTitle, { color: colors.text }]}>Galeri Foto</Text>
              <Text style={[styles.headerSub, { color: colors.textMuted }]}>Koleksi momen terbaik Erine</Text>
            </View>
          </View>
          <View style={[styles.countBadge, { backgroundColor: colors.primary + '22' }]}>
            <Text style={[styles.countTxt, { color: colors.primary }]}>{GALLERY_DATA.length} Foto</Text>
          </View>
        </LinearGradient>

        <FlatList
          data={GALLERY_DATA}
          keyExtractor={(_, i) => String(i)}
          renderItem={renderItem}
          numColumns={COLS}
          columnWrapperStyle={styles.row}
          contentContainerStyle={{ padding: SPACING.md, paddingBottom: insets.bottom + 90 }}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => {}} tintColor={colors.primary} />}
          showsVerticalScrollIndicator={false}
        />

        {/* Lightbox Modal */}
        <Modal visible={!!selected} transparent animationType="fade" onRequestClose={() => setSelected(null)}>
          <Pressable style={styles.modalBg} onPress={() => setSelected(null)}>
            <View style={[styles.modalCard, { backgroundColor: colors.bgCard }]}>
              <Image
                source={{ uri: selected?.img }}
                style={styles.modalImg}
                contentFit="contain"
              />
              <LinearGradient colors={['transparent', 'rgba(0,0,0,0.92)']} style={styles.modalOverlay} />
              <View style={styles.modalInfo}>
                <Text style={styles.modalTitle} numberOfLines={1}>{selected?.title}</Text>
                <Text style={[styles.modalDate, { color: 'rgba(255,255,255,0.6)' }]}>{selected?.date}</Text>
              </View>
              <TouchableOpacity style={styles.closeBtn} onPress={() => setSelected(null)}>
                <View style={styles.closeBtnInner}>
                  <MaterialCommunityIcons name="close" size={20} color="#fff" />
                </View>
              </TouchableOpacity>
            </View>
          </Pressable>
        </Modal>
      </View>
    </BackgroundPattern>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: SPACING.md, paddingVertical: SPACING.md },
  headerRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  headerTitle: { fontSize: 22, ...FONTS.bold },
  headerSub: { fontSize: 12 },
  countBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: RADIUS.full },
  countTxt: { fontSize: 12, ...FONTS.bold },
  row: { gap: SPACING.sm, marginBottom: SPACING.sm },
  imgWrap: { width: IMG_SIZE, height: IMG_SIZE, borderRadius: RADIUS.md, overflow: 'hidden' },
  img: { width: '100%', height: '100%' },
  imgOverlay: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 40 },
  imgDate: { position: 'absolute', bottom: 4, left: 4, right: 4, color: '#fff', fontSize: 8, ...FONTS.medium },
  // Modal
  modalBg: { flex: 1, backgroundColor: 'rgba(0,0,0,0.96)', alignItems: 'center', justifyContent: 'center' },
  modalCard: { width: width - 32, borderRadius: RADIUS.xl, overflow: 'hidden' },
  modalImg: { width: '100%', height: 400 },
  modalOverlay: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 140 },
  modalInfo: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: SPACING.md },
  modalTitle: { color: '#fff', fontSize: 16, ...FONTS.bold },
  modalDate: { fontSize: 12, marginTop: 2 },
  closeBtn: { position: 'absolute', top: 12, right: 12 },
  closeBtnInner: { width: 34, height: 34, borderRadius: 17, backgroundColor: 'rgba(0,0,0,0.6)', alignItems: 'center', justifyContent: 'center' },
});
