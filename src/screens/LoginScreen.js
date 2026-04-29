// src/screens/LoginScreen.js
import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TextInput, TouchableOpacity,
  KeyboardAvoidingView, Platform, StatusBar, Alert, Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Image } from 'expo-image';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../api/firebaseConfig';
import BackgroundPattern from '../components/BackgroundPattern';
import { SPACING, FONTS, RADIUS } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';

const { width } = Dimensions.get('window');
const LOGO = 'https://cavallery.id/wp-content/uploads/2025/08/cava.jpg';

function InputField({ icon, label, value, onChangeText, secureTextEntry, right, colors, ...rest }) {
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
          secureTextEntry={secureTextEntry}
          autoCapitalize="none"
          {...rest}
        />
        {right}
      </View>
    </View>
  );
}

export default function LoginScreen({ navigation, onLogin }) {
  const { colors, isDarkMode } = useTheme();
  const insets = useSafeAreaInsets();
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading]   = useState(false);
  const [showPw, setShowPw]     = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Akses Ditolak', 'Mohon isi email dan kata sandi Anda.');
      return;
    }
    try {
      setLoading(true);
      await signInWithEmailAndPassword(auth, email, password);
      if (onLogin) onLogin();
    } catch {
      Alert.alert('Gagal Masuk', 'Email atau kata sandi salah.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <BackgroundPattern>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.root}>
        
        {/* Top Gradient Decoration */}
        <LinearGradient
          colors={isDarkMode ? ['#2D1800', 'transparent'] : ['#F4EDE2', 'transparent']}
          style={[styles.topGrad, { paddingTop: insets.top }]}
        >
          <View style={styles.logoWrap}>
            <Image source={{ uri: LOGO }} style={styles.logo} />
            <Text style={[styles.appName, { color: colors.text }]}>Cavallery ID</Text>
            <Text style={[styles.appSub, { color: colors.primary }]}>✦  Fanbase of Catherina Vallencia  ✦</Text>
          </View>
        </LinearGradient>

        {/* Form Card */}
        <View style={[styles.card, { backgroundColor: colors.bgCard, borderColor: colors.borderLight }]}>
          <Text style={[styles.formTitle, { color: colors.text }]}>Masuk ke Akun</Text>
          <Text style={[styles.formSub, { color: colors.textMuted }]}>Selamat datang kembali di Cavallery ID!</Text>

          <InputField
            icon="email-outline"
            label="Email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            placeholder="nama@email.com"
            colors={colors}
          />

          <InputField
            icon="lock-outline"
            label="Kata Sandi"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPw}
            placeholder="Masukkan kata sandi"
            colors={colors}
            right={
              <TouchableOpacity onPress={() => setShowPw(!showPw)}>
                <MaterialCommunityIcons name={showPw ? 'eye-off-outline' : 'eye-outline'} size={18} color={colors.textMuted} />
              </TouchableOpacity>
            }
          />

          <TouchableOpacity
            style={[styles.loginBtn, { opacity: loading ? 0.7 : 1 }]}
            onPress={handleLogin}
            disabled={loading}
            activeOpacity={0.85}
          >
            <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.loginBtnGrad}>
              <MaterialCommunityIcons name="login" size={18} color="#fff" />
              <Text style={styles.loginBtnTxt}>{loading ? 'MASUK...' : 'MASUK'}</Text>
            </LinearGradient>
          </TouchableOpacity>

          <View style={styles.registerRow}>
            <Text style={[styles.registerTxt, { color: colors.textMuted }]}>Belum punya akun? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Register')}>
              <Text style={[styles.registerLink, { color: colors.primary }]}>Daftar Sekarang</Text>
            </TouchableOpacity>
          </View>
        </View>

        <Text style={[styles.footer, { color: colors.textMuted, paddingBottom: insets.bottom + 16 }]}>
          Developed by Cavallery Operation Team{'\n'}© 2026 Cavallery ID. All Right Reserved.
        </Text>
      </KeyboardAvoidingView>
    </BackgroundPattern>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  topGrad: { alignItems: 'center', paddingBottom: 30 },
  logoWrap: { alignItems: 'center', paddingTop: 40 },
  logo: { width: 88, height: 88, borderRadius: 44, marginBottom: 14 },
  appName: { fontSize: 26, ...FONTS.black },
  appSub: { fontSize: 13, ...FONTS.semibold, marginTop: 4 },
  card: {
    marginHorizontal: SPACING.md,
    borderRadius: RADIUS.xl,
    borderWidth: 1,
    padding: SPACING.lg,
  },
  formTitle: { fontSize: 20, ...FONTS.bold, marginBottom: 4 },
  formSub: { fontSize: 13, marginBottom: SPACING.lg },
  inputGroup: { marginBottom: SPACING.md },
  inputLabel: { fontSize: 11, ...FONTS.semibold, marginBottom: 6, textTransform: 'uppercase', letterSpacing: 0.5 },
  inputRow: {
    flexDirection: 'row', alignItems: 'center',
    borderRadius: RADIUS.md, borderWidth: 1,
    paddingHorizontal: SPACING.sm + 4, height: 50, gap: 10,
  },
  input: { flex: 1, fontSize: 14 },
  loginBtn: { borderRadius: RADIUS.md, overflow: 'hidden', marginTop: SPACING.sm },
  loginBtnGrad: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', height: 52, gap: 8 },
  loginBtnTxt: { color: '#fff', fontSize: 15, ...FONTS.bold, letterSpacing: 1 },
  registerRow: { flexDirection: 'row', justifyContent: 'center', marginTop: SPACING.lg },
  registerTxt: { fontSize: 13 },
  registerLink: { fontSize: 13, ...FONTS.bold },
  footer: { textAlign: 'center', fontSize: 10, marginTop: SPACING.md, lineHeight: 16 },
});
