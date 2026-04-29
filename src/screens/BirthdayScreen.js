// src/screens/BirthdayScreen.js
import React, { useState, useEffect, useCallback } from 'react';
import {
  View, Text, StyleSheet, FlatList, RefreshControl, StatusBar, ActivityIndicator
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import BackgroundPattern from '../components/BackgroundPattern';
import BirthdayCard from '../components/BirthdayCard';
import { fetchBirthday } from '../api/jkt48Api';
import { SPACING, FONTS, RADIUS } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';

export default function BirthdayScreen() {
  const { colors, isDarkMode } = useTheme();
  const insets = useSafeAreaInsets();
  const [birthdays, setBirthdays] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadData = useCallback(async () => {
    try {
      const data = await fetchBirthday();
      setBirthdays(data);
    } catch (error) {
      console.warn("fetchBirthday error:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const onRefresh = () => {
    setRefreshing(true);
    loadData();
  };

  return (
    <BackgroundPattern>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <View style={[styles.root, { paddingTop: insets.top }]}>
        <LinearGradient
          colors={isDarkMode ? ['#2D1800', 'transparent'] : ['#F4EDE2', 'transparent']}
          style={styles.header}
        >
          <View style={styles.headerRow}>
            <MaterialCommunityIcons name="cake-variant" size={26} color={colors.primary} />
            <View>
              <Text style={[styles.title, { color: colors.text }]}>Ulang Tahun</Text>
              <Text style={[styles.sub, { color: colors.textMuted }]}>
                Daftar hari spesial anggota JKT48
              </Text>
            </View>
          </View>
        </LinearGradient>

        <FlatList
          data={birthdays}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => <BirthdayCard item={item} />}
          refreshControl={
            <RefreshControl 
              refreshing={refreshing} 
              onRefresh={onRefresh} 
              tintColor={colors.primary} 
              colors={[colors.primary]}
            />
          }
          contentContainerStyle={{ 
            padding: SPACING.md, 
            paddingBottom: insets.bottom + 90 
          }}
          ListEmptyComponent={
            <View style={styles.empty}>
              {loading ? (
                <ActivityIndicator size="large" color={colors.primary} />
              ) : (
                <>
                  <MaterialCommunityIcons name="cake-variant-outline" size={64} color={colors.borderLight} />
                  <Text style={[styles.emptyTxt, { color: colors.textMuted }]}>
                    Tidak ada data ulang tahun tersedia
                  </Text>
                </>
              )}
            </View>
          }
          showsVerticalScrollIndicator={false}
        />
      </View>
    </BackgroundPattern>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: { paddingHorizontal: SPACING.md, paddingVertical: SPACING.md },
  headerRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  title: { fontSize: 22, ...FONTS.bold },
  sub: { fontSize: 12 },
  empty: { marginTop: 100, alignItems: 'center', justifyContent: 'center', gap: 16 },
  emptyTxt: { fontSize: 15, textAlign: 'center' },
});
