// src/screens/RegisterScreen.js
import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TextInput, TouchableOpacity,
  KeyboardAvoidingView, Platform, StatusBar, Alert, ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Image } from 'expo-image';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { ref, set } from 'firebase/database';
import { auth, db } from '../api/firebaseConfig';
import BackgroundPattern from '../components/BackgroundPattern';
import { SPACING, FONTS, RADIUS } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';

const LOGO = 'https://cavallery.id/wp-content/uploads/2025/08/cava.jpg';

function InputField({ icon, label, value, onChangeText, right, colors, ...rest }) {
  return (
    <View style={styles.inputGroup}>
      <Text style={[styles.inputLabel, { color: colors.textMuted }]}>{label}</Text>
      <View style={[styles.inputRow, { backgroundColor: colors.bgCard, borderColor: colors.border }]}>
        <MaterialCommunityIcons name={icon} size={18} color={colors.primary} />
        <TextInput
          style={[styles.input, { color: colors.text }]}
          placeholderTextColor={colors.textMuted}
          value={value}
          onChangeText={onChangeText}
          autoCapitalize="none"
          {...rest}
        />
        {right}
      </View>
    </View>
  );
}

export default function RegisterScreen({ navigation }) {
  const { colors, isDarkMode } = useTheme();
  const insets = useSafeAreaInsets();
  const [name, setName]               = useState('');
  const [email, setEmail]             = useState('');
  const [isMember, setIsMember]       = useState(false);
  const [memberId, setMemberId]       = useState('');
  const [password, setPassword]       = useState('');
  const [confirmPw, setConfirmPw]     = useState('');
  const [loading, setLoading]         = useState(false);
  const [showPw, setShowPw]           = useState(false);

  const handleRegister = async () => {
    if (!name || !email || !password || !confirmPw || (isMember && !memberId)) {
      Alert.alert('Data Tidak Lengkap', 'Mohon lengkapi semua kolom pendaftaran.');
      return;
    }
    if (password !== confirmPw) {
      Alert.alert('Kata Sandi Tidak Cocok', 'Konfirmasi kata sandi harus sama dengan kata sandi yang dimasukkan.');
      return;
    }
    try {
      setLoading(true);
      const { user } = await createUserWithEmailAndPassword(auth, email, password);
      await set(ref(db, 'users/' + user.uid), {
        name, email, isMember,
        memberId: isMember ? memberId : null,
        createdAt: new Date().toISOString(),
      });
      Alert.alert('Pendaftaran Berhasil', 'Selamat bergabung dalam barisan Cavallery ID!', [
        { text: 'Masuk Sekarang', onPress: () => navigation.goBack() },
      ]);
    } catch (e) {
      const msg = e.code === 'auth/email-already-in-use'
        ? 'Alamat surel ini sudah terdaftar.'
        : 'Terjadi kesalahan saat mendaftar.';
      Alert.alert('Pendaftaran Gagal', msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <BackgroundPattern>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.root}>
        <ScrollView
          contentContainerStyle={{ paddingTop: insets.top, paddingBottom: insets.bottom + 30 }}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <LinearGradient
            colors={isDarkMode ? ['#2D1800', 'transparent'] : ['#F4EDE2', 'transparent']}
            style={styles.topGrad}
          >
            <TouchableOpacity style={[styles.backBtn, { backgroundColor: colors.bgCard, borderColor: colors.borderLight }]} onPress={() => navigation.goBack()}>
              <MaterialCommunityIcons name="arrow-left" size={20} color={colors.primary} />
            </TouchableOpacity>
            <Image source={{ uri: LOGO }} style={styles.logo} />
            <Text style={[styles.appName, { color: colors.text }]}>Daftar Akun</Text>
            <Text style={[styles.appSub, { color: colors.primary }]}>✦  Bergabung dengan Cavallery ID  ✦</Text>
          </LinearGradient>

          {/* Form */}
          <View style={[styles.card, { backgroundColor: colors.bgCard, borderColor: colors.borderLight }]}>
            {/* Tipe Anggota */}
            <Text style={[styles.sectionLabel, { color: colors.text }]}>Tipe Pendaftaran</Text>
            <View style={styles.typeRow}>
              {[
                { key: false, label: 'Pengguna Umum', icon: 'account-outline', desc: 'Pengguna biasa' },
                { key: true,  label: 'Anggota Cavallery', icon: 'shield-star-outline', desc: 'Punya nomor anggota' },
              ].map((t) => (
                <TouchableOpacity
                  key={String(t.key)}
                  style={[
                    styles.typeCard,
                    { borderColor: isMember === t.key ? colors.primary : colors.borderLight, backgroundColor: isMember === t.key ? colors.primary + '18' : colors.bgCardLight },
                  ]}
                  onPress={() => setIsMember(t.key)}
                  activeOpacity={0.8}
                >
                  <MaterialCommunityIcons name={t.icon} size={22} color={isMember === t.key ? colors.primary : colors.textMuted} />
                  <Text style={[styles.typeLabel, { color: isMember === t.key ? colors.primary : colors.text }]}>{t.label}</Text>
                  <Text style={[styles.typeDesc, { color: colors.textMuted }]}>{t.desc}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <InputField icon="account-outline" label="Nama Lengkap" value={name} onChangeText={setName} placeholder="Nama lengkap kamu" colors={colors} />
            <InputField icon="email-outline" label="Alamat Surel" value={email} onChangeText={setEmail} placeholder="nama@email.com" keyboardType="email-address" colors={colors} />

            {isMember && (
              <InputField icon="card-account-details-outline" label="Nomor Anggota Cavallery" value={memberId} onChangeText={setMemberId} placeholder="Masukkan nomor anggota" colors={colors} />
            )}

            <InputField
              icon="lock-outline"
              label="Kata Sandi"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPw}
              placeholder="Min. 6 karakter"
              colors={colors}
              right={
                <TouchableOpacity onPress={() => setShowPw(!showPw)}>
                  <MaterialCommunityIcons name={showPw ? 'eye-off-outline' : 'eye-outline'} size={18} color={colors.textMuted} />
                </TouchableOpacity>
              }
            />
            <InputField
              icon="lock-check-outline"
              label="Konfirmasi Kata Sandi"
              value={confirmPw}
              onChangeText={setConfirmPw}
              secureTextEntry={!showPw}
              placeholder="Ulangi kata sandi"
              colors={colors}
            />

            <TouchableOpacity
              style={[styles.registerBtn, { opacity: loading ? 0.7 : 1 }]}
              onPress={handleRegister}
              disabled={loading}
              activeOpacity={0.85}
            >
              <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.registerBtnGrad}>
                <MaterialCommunityIcons name="account-plus" size={18} color="#fff" />
                <Text style={styles.registerBtnTxt}>{loading ? 'MENDAFTAR...' : 'DAFTAR'}</Text>
              </LinearGradient>
            </TouchableOpacity>

            <View style={styles.loginRow}>
              <Text style={[styles.loginTxt, { color: colors.textMuted }]}>Sudah punya akun? </Text>
              <TouchableOpacity onPress={() => navigation.goBack()}>
                <Text style={[styles.loginLink, { color: colors.primary }]}>Masuk</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </BackgroundPattern>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  topGrad: { alignItems: 'center', paddingBottom: 24, paddingTop: 20 },
  backBtn: { alignSelf: 'flex-start', marginLeft: SPACING.md, marginBottom: 16, width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', borderWidth: 1 },
  logo: { width: 72, height: 72, borderRadius: 36, marginBottom: 12 },
  appName: { fontSize: 22, ...FONTS.black },
  appSub: { fontSize: 12, ...FONTS.semibold, marginTop: 4 },
  card: { marginHorizontal: SPACING.md, borderRadius: RADIUS.xl, borderWidth: 1, padding: SPACING.md },
  sectionLabel: { fontSize: 12, ...FONTS.bold, marginBottom: SPACING.sm, textTransform: 'uppercase', letterSpacing: 0.5 },
  typeRow: { flexDirection: 'row', gap: SPACING.sm, marginBottom: SPACING.md },
  typeCard: { flex: 1, borderRadius: RADIUS.md, borderWidth: 1.5, padding: 12, alignItems: 'center', gap: 4 },
  typeLabel: { fontSize: 12, ...FONTS.bold, textAlign: 'center' },
  typeDesc: { fontSize: 10, textAlign: 'center' },
  inputGroup: { marginBottom: SPACING.sm + 2 },
  inputLabel: { fontSize: 11, ...FONTS.semibold, marginBottom: 6, textTransform: 'uppercase', letterSpacing: 0.5 },
  inputRow: { flexDirection: 'row', alignItems: 'center', borderRadius: RADIUS.md, borderWidth: 1, paddingHorizontal: SPACING.sm + 4, height: 50, gap: 10 },
  input: { flex: 1, fontSize: 14 },
  registerBtn: { borderRadius: RADIUS.md, overflow: 'hidden', marginTop: SPACING.sm },
  registerBtnGrad: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', height: 52, gap: 8 },
  registerBtnTxt: { color: '#fff', fontSize: 15, ...FONTS.bold, letterSpacing: 1 },
  loginRow: { flexDirection: 'row', justifyContent: 'center', marginTop: SPACING.md },
  loginTxt: { fontSize: 13 },
  loginLink: { fontSize: 13, ...FONTS.bold },
});
