// src/screens/ProfileScreen.js
import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, ScrollView, Alert,
  TouchableOpacity, ActivityIndicator, StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Image } from 'expo-image';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ref, onValue, update } from 'firebase/database';
import * as ImagePicker from 'expo-image-picker';
import { auth, db } from '../api/firebaseConfig';
import BackgroundPattern from '../components/BackgroundPattern';
import { SPACING, FONTS, RADIUS } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';

const DEFAULT_AVATAR = 'https://cavallery.id/wp-content/uploads/2025/08/cava.jpg';

function InfoRow({ icon, label, value, colors }) {
  return (
    <View style={[styles.infoRow, { borderBottomColor: colors.borderLight }]}>
      <View style={[styles.infoIcon, { backgroundColor: colors.primary + '18' }]}>
        <MaterialCommunityIcons name={icon} size={16} color={colors.primary} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={[styles.infoLabel, { color: colors.textMuted }]}>{label}</Text>
        <Text style={[styles.infoValue, { color: colors.text }]}>{value || '—'}</Text>
      </View>
    </View>
  );
}

export default function ProfileScreen({ onLogout }) {
  const { colors, isDarkMode, toggleTheme } = useTheme();
  const insets = useSafeAreaInsets();
  const [userData, setUserData] = useState(null);
  const [loading, setLoading]   = useState(true);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    const user = auth.currentUser;
    if (!user) { setLoading(false); return; }
    const unsub = onValue(ref(db, 'users/' + user.uid), (snap) => {
      setUserData(snap.val());
      setLoading(false);
    });
    return unsub;
  }, []);

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Izin Ditolak', 'Maaf, kami butuh izin galeri untuk mengubah foto profil.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.5,
    });

    if (!result.canceled) {
      handleUpdatePhoto(result.assets[0].uri);
    }
  };

  const handleUpdatePhoto = async (uri) => {
    try {
      setUploading(true);
      const user = auth.currentUser;
      if (!user) return;
      
      // In a real app with storage, you'd upload the file and get a URL.
      // For now, we update the local database with the URI for immediate feedback.
      await update(ref(db, 'users/' + user.uid), {
        photoURL: uri
      });
      
      Alert.alert('Berhasil', 'Foto profil Anda telah diperbarui.');
    } catch (e) {
      Alert.alert('Gagal', 'Terjadi kesalahan saat memperbarui foto.');
    } finally {
      setUploading(false);
    }
  };

  const handleLogout = () => {
    Alert.alert('Keluar Akun', 'Yakin ingin keluar dari akun Cavallery ID?', [
      { text: 'Batal', style: 'cancel' },
      { text: 'Keluar', style: 'destructive', onPress: () => { auth.signOut(); if (onLogout) onLogout(); } },
    ]);
  };

  if (loading) {
    return (
      <BackgroundPattern>
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      </BackgroundPattern>
    );
  }

  return (
    <BackgroundPattern>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <ScrollView
        style={{ paddingTop: insets.top }}
        contentContainerStyle={{ paddingBottom: insets.bottom + 90 }}
        showsVerticalScrollIndicator={false}
      >
        <LinearGradient
          colors={isDarkMode ? ['#2D1800', '#1a1208'] : ['#F4EDE2', '#FAF6F0']}
          style={styles.hero}
        >
          <View style={styles.avatarWrap}>
            <TouchableOpacity onPress={pickImage} disabled={uploading}>
              <Image source={{ uri: userData?.photoURL || DEFAULT_AVATAR }} style={styles.avatar} />
              {uploading ? (
                <View style={[styles.editIcon, { backgroundColor: 'rgba(0,0,0,0.5)' }]}>
                  <ActivityIndicator size="small" color="#fff" />
                </View>
              ) : (
                <View style={[styles.editIcon, { backgroundColor: colors.primary }]}>
                  <MaterialCommunityIcons name="camera" size={14} color="#fff" />
                </View>
              )}
            </TouchableOpacity>
            {userData?.isMember && (
              <View style={[styles.memberBadge, { backgroundColor: colors.primary }]}>
                <MaterialCommunityIcons name="shield-star" size={12} color="#fff" />
              </View>
            )}
          </View>
          <Text style={[styles.heroName, { color: colors.text }]}>{userData?.name || 'Cavallerista'}</Text>
          <View style={[styles.heroBadge, { backgroundColor: userData?.isMember ? colors.primary + '28' : colors.bgCardLight, borderColor: userData?.isMember ? colors.primary : colors.borderLight }]}>
            <MaterialCommunityIcons name={userData?.isMember ? 'shield-star' : 'account'} size={13} color={userData?.isMember ? colors.primary : colors.textMuted} />
            <Text style={[styles.heroBadgeTxt, { color: userData?.isMember ? colors.primary : colors.textMuted }]}>
              {userData?.isMember ? 'Anggota Cavallery' : 'Pengguna Umum'}
            </Text>
          </View>
        </LinearGradient>

        <View style={styles.content}>
          <View style={[styles.card, { backgroundColor: colors.bgCard, borderColor: colors.borderLight }]}>
            <Text style={[styles.cardTitle, { color: colors.text }]}>Informasi Akun</Text>
            <InfoRow icon="account-outline" label="Nama" value={userData?.name} colors={colors} />
            <InfoRow icon="email-outline" label="Email" value={userData?.email} colors={colors} />
            {userData?.isMember && (
              <InfoRow icon="card-account-details-outline" label="Nomor Anggota" value={userData?.memberId} colors={colors} />
            )}
            <InfoRow icon="calendar-outline" label="Bergabung" value={userData?.createdAt ? new Date(userData.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) : null} colors={colors} />
          </View>

          <View style={[styles.card, { backgroundColor: colors.bgCard, borderColor: colors.borderLight }]}>
            <Text style={[styles.cardTitle, { color: colors.text }]}>Pengaturan</Text>
            <TouchableOpacity style={styles.settingRow} onPress={toggleTheme}>
              <View style={[styles.settingIcon, { backgroundColor: colors.primary + '18' }]}>
                <MaterialCommunityIcons name={isDarkMode ? 'weather-sunny' : 'weather-night'} size={18} color={colors.primary} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.settingLabel, { color: colors.text }]}>Tema Tampilan</Text>
                <Text style={[styles.settingDesc, { color: colors.textMuted }]}>{isDarkMode ? 'Mode Gelap Aktif' : 'Mode Terang Aktif'}</Text>
              </View>
              <MaterialCommunityIcons name="chevron-right" size={20} color={colors.textMuted} />
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={[styles.logoutBtn, { borderColor: '#EF4444' }]} onPress={handleLogout} activeOpacity={0.8}>
            <MaterialCommunityIcons name="logout" size={18} color="#EF4444" />
            <Text style={[styles.logoutTxt]}>Keluar dari Akun</Text>
          </TouchableOpacity>

          <Text style={[styles.version, { color: colors.textMuted }]}>
            © 2026 Cavallery ID. All Right Reserved.
          </Text>
        </View>
      </ScrollView>
    </BackgroundPattern>
  );
}

const styles = StyleSheet.create({
  hero: { alignItems: 'center', paddingVertical: 36 },
  avatarWrap: { position: 'relative', marginBottom: 12 },
  avatar: { width: 90, height: 90, borderRadius: 45 },
  editIcon: { position: 'absolute', bottom: 0, right: 0, width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: '#fff', zIndex: 2 },
  memberBadge: { position: 'absolute', top: 0, right: 0, width: 24, height: 24, borderRadius: 12, alignItems: 'center', justifyContent: 'center', zIndex: 1 },
  heroName: { fontSize: 22, ...FONTS.bold },
  heroBadge: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 8, paddingHorizontal: 12, paddingVertical: 5, borderRadius: RADIUS.full, borderWidth: 1 },
  heroBadgeTxt: { fontSize: 12, ...FONTS.semibold },
  content: { padding: SPACING.md, gap: SPACING.md },
  card: { borderRadius: RADIUS.lg, borderWidth: 1, padding: SPACING.md },
  cardTitle: { fontSize: 15, ...FONTS.bold, marginBottom: SPACING.sm },
  infoRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10, borderBottomWidth: 0.5 },
  infoIcon: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  infoLabel: { fontSize: 10, marginBottom: 2 },
  infoValue: { fontSize: 14, ...FONTS.semibold },
  settingRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 8 },
  settingIcon: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  settingLabel: { fontSize: 14, ...FONTS.semibold },
  settingDesc: { fontSize: 12, marginTop: 1 },
  logoutBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, height: 50, borderRadius: RADIUS.md, borderWidth: 1.5 },
  logoutTxt: { color: '#EF4444', fontSize: 15, ...FONTS.bold },
  version: { textAlign: 'center', fontSize: 11 },
});
