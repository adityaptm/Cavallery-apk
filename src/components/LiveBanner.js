// src/components/LiveBanner.js
import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, Linking } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useTheme } from '../context/ThemeContext';
import { RADIUS, SPACING, FONTS } from '../constants/theme';

export default function LiveBanner({ item }) {
  const { colors } = useTheme();
  const pulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1.3, duration: 600, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 1, duration: 600, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  if (!item) return null;

  const handlePress = () => {
    const url = item.streaming_url_list?.[0]?.url || item.url;
    if (url) Linking.openURL(url);
  };

  return (
    <TouchableOpacity onPress={handlePress} activeOpacity={0.88} style={styles.wrapper}>
      <LinearGradient colors={['#8B0000', '#3B0000']} style={styles.container}>
        {item.img && (
          <Image source={{ uri: item.img }} style={styles.thumb} contentFit="cover" />
        )}
        <View style={styles.content}>
          <View style={styles.livePill}>
            <Animated.View style={[styles.dot, { transform: [{ scale: pulse }] }]} />
            <Text style={styles.liveTxt}>LIVE</Text>
          </View>
          <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
          <Text style={styles.sub} numberOfLines={1}>
            {item.type === 'idn' ? 'IDN Live' : 'Showroom'} · Ketuk untuk tonton
          </Text>
        </View>
        <MaterialCommunityIcons name="play-circle" size={40} color="rgba(255,255,255,0.85)" />
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginHorizontal: SPACING.md, marginBottom: SPACING.sm, borderRadius: RADIUS.lg, elevation: 8, shadowColor: '#8B0000', shadowOpacity: 0.4, shadowRadius: 10, shadowOffset: { width: 0, height: 4 } },
  container: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm, padding: SPACING.md, borderRadius: RADIUS.lg },
  thumb: { width: 54, height: 54, borderRadius: RADIUS.md },
  content: { flex: 1 },
  livePill: { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: 'rgba(255,0,0,0.8)', alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 3, borderRadius: RADIUS.full, marginBottom: 4 },
  dot: { width: 7, height: 7, borderRadius: 3.5, backgroundColor: '#fff' },
  liveTxt: { color: '#fff', fontSize: 10, ...FONTS.black, letterSpacing: 1 },
  name: { color: '#fff', fontSize: 16, ...FONTS.bold },
  sub: { color: 'rgba(255,255,255,0.65)', fontSize: 11, marginTop: 2 },
});
