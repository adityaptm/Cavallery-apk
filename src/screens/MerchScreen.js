// src/screens/MerchScreen.js
import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity,
  StatusBar, ActivityIndicator, Linking, Dimensions, Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Image } from 'expo-image';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ref, onValue } from 'firebase/database';
import { db } from '../api/firebaseConfig';
import BackgroundPattern from '../components/BackgroundPattern';
import { SPACING, FONTS, RADIUS } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';

const { width } = Dimensions.get('window');
const CARD_W = (width - SPACING.md * 2 - SPACING.sm) / 2;

const MERCH_URL = 'https://merchandise.cavallery.id/';

function MerchCard({ item, colors }) {
  const soldOut = item.status === 'Habis';
  const priceFormatted = typeof item.price === 'number' 
    ? `Rp ${item.price.toLocaleString('id-ID')}`
    : (item.price || 'Rp 0');

  const handleBuy = () => {
    if (soldOut) return;
    Alert.alert(
      'Konfirmasi Pembelian',
      `Anda ingin memesan "${item.name}"?`,
      [
        { text: 'Batal', style: 'cancel' },
        { text: 'Beli Sekarang', onPress: () => Linking.openURL(MERCH_URL) },
      ]
    );
  };

  return (
    <View style={[styles.card, { backgroundColor: colors.bgCard, borderColor: colors.borderLight }]}>
      <TouchableOpacity activeOpacity={0.85} onPress={() => Linking.openURL(MERCH_URL)}>
        <View style={styles.imgWrap}>
          <Image source={{ uri: item.img || item.image }} style={styles.img} contentFit="cover" transition={300} />
          {soldOut && (
            <View style={styles.soldOverlay}>
              <Text style={styles.soldTxt}>HABIS</Text>
            </View>
          )}
          {item.badge && !soldOut && (
            <LinearGradient colors={['#c9a66b', '#a07840']} style={styles.badgeWrap}>
              <Text style={styles.badgeTxt}>{item.badge}</Text>
            </LinearGradient>
          )}
        </View>
      </TouchableOpacity>
      
      <View style={styles.cardBody}>
        <Text style={[styles.cardName, { color: colors.text }]} numberOfLines={1}>{item.name || item.title}</Text>
        <Text style={[styles.cardPrice, { color: colors.primary }]}>{priceFormatted}</Text>
        
        <View style={styles.actionRow}>
          <TouchableOpacity 
            style={[styles.buyBtn, { backgroundColor: soldOut ? colors.borderLight : colors.primary }]}
            onPress={handleBuy}
            disabled={soldOut}
          >
            <MaterialCommunityIcons name="cart-plus" size={14} color="#fff" />
            <Text style={styles.buyBtnTxt}>Beli</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.favBtn, { borderColor: colors.borderLight }]}
            onPress={() => Alert.alert('Favorit', 'Produk ditambahkan ke favorit.')}
          >
            <MaterialCommunityIcons name="heart-outline" size={14} color={colors.textMuted} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

export default function MerchScreen() {
  const { colors, isDarkMode } = useTheme();
  const insets = useSafeAreaInsets();
  const [merchData, setMerchData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const merchRef = ref(db, 'merchandise');
    const unsub = onValue(merchRef, (snap) => {
      const data = snap.val();
      if (data) {
        const list = Object.keys(data).map(key => ({
          id: key,
          ...data[key]
        }));
        setMerchData(list);
      } else {
        setMerchData([]);
      }
      setLoading(false);
    }, (error) => {
      console.error("Firebase Merch Error:", error);
      setLoading(false);
    });
    return unsub;
  }, []);

  return (
    <BackgroundPattern>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <View style={[styles.root, { paddingTop: insets.top }]}>
        <LinearGradient
          colors={isDarkMode ? ['#2D1800', 'transparent'] : ['#F4EDE2', 'transparent']}
          style={styles.header}
        >
          <View style={styles.headerRow}>
            <MaterialCommunityIcons name="storefront" size={26} color={colors.primary} />
            <View style={{ flex: 1 }}>
              <Text style={[styles.headerTitle, { color: colors.text }]}>Toko Merch</Text>
              <Text style={[styles.headerSub, { color: colors.textMuted }]}>Produk resmi Cavallery ID</Text>
            </View>
            <TouchableOpacity
              style={[styles.shopBtn, { backgroundColor: colors.primary }]}
              onPress={() => Linking.openURL(MERCH_URL)}
              activeOpacity={0.8}
            >
              <MaterialCommunityIcons name="open-in-new" size={14} color="#fff" />
              <Text style={styles.shopBtnTxt}>Store</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {loading ? (
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <ActivityIndicator size="large" color={colors.primary} />
          </View>
        ) : (
          <FlatList
            data={merchData}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <MerchCard item={item} colors={colors} />}
            numColumns={2}
            columnWrapperStyle={styles.row}
            contentContainerStyle={{ padding: SPACING.md, paddingBottom: insets.bottom + 90 }}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={
              <View style={{ marginTop: 100, alignItems: 'center' }}>
                <MaterialCommunityIcons name="store-off-outline" size={64} color={colors.borderLight} />
                <Text style={{ color: colors.textMuted, marginTop: 10 }}>Belum ada produk tersedia</Text>
              </View>
            }
          />
        )}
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
  shopBtn: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 12, paddingVertical: 7, borderRadius: RADIUS.full },
  shopBtnTxt: { color: '#fff', fontSize: 12, ...FONTS.bold },
  row: { gap: SPACING.sm, marginBottom: SPACING.sm },
  card: { width: CARD_W, borderRadius: RADIUS.lg, borderWidth: 1, overflow: 'hidden' },
  imgWrap: { width: '100%', height: CARD_W, position: 'relative' },
  img: { width: '100%', height: '100%' },
  soldOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.6)', alignItems: 'center', justifyContent: 'center' },
  soldTxt: { color: '#fff', fontSize: 14, ...FONTS.black, letterSpacing: 2 },
  badgeWrap: { position: 'absolute', top: 8, right: 8, paddingHorizontal: 8, paddingVertical: 3, borderRadius: RADIUS.full },
  badgeTxt: { color: '#fff', fontSize: 9, ...FONTS.bold },
  cardBody: { padding: 8 },
  cardName: { fontSize: 12, ...FONTS.semibold, marginBottom: 2 },
  cardPrice: { fontSize: 13, ...FONTS.bold, marginBottom: 8 },
  actionRow: { flexDirection: 'row', gap: 6 },
  buyBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 4, height: 32, borderRadius: RADIUS.sm },
  buyBtnTxt: { color: '#fff', fontSize: 11, ...FONTS.bold },
  favBtn: { width: 32, height: 32, borderRadius: RADIUS.sm, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  footer: { textAlign: 'center', fontSize: 10, lineHeight: 16 },
});
