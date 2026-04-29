// src/navigation/AppNavigator.js
import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import HomeScreen     from '../screens/HomeScreen';
import ScheduleScreen from '../screens/ScheduleScreen';
import NewsScreen     from '../screens/NewsScreen';
import MerchScreen    from '../screens/MerchScreen';
import GalleryScreen  from '../screens/GalleryScreen';
import AboutScreen    from '../screens/AboutScreen';
import ProfileScreen  from '../screens/ProfileScreen';
import LoginScreen    from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import { useTheme }   from '../context/ThemeContext';
import { FONTS, RADIUS } from '../constants/theme';

const Tab   = createBottomTabNavigator();
const Stack = createStackNavigator();

const TABS = [
  { name: 'Home',     component: HomeScreen,     icon: 'home',                iconOutline: 'home-outline',                label: 'Beranda' },
  { name: 'Schedule', component: ScheduleScreen, icon: 'calendar-clock',      iconOutline: 'calendar-clock-outline',      label: 'Jadwal' },
  { name: 'News',     component: NewsScreen,      icon: 'newspaper-variant',   iconOutline: 'newspaper-variant-outline',   label: 'Berita' },
  { name: 'Gallery',  component: GalleryScreen,  icon: 'image-multiple',      iconOutline: 'image-multiple-outline',      label: 'Galeri' },
  { name: 'Merch',    component: MerchScreen,    icon: 'storefront',          iconOutline: 'storefront-outline',          label: 'Toko' },
  { name: 'About',    component: AboutScreen,    icon: 'information',         iconOutline: 'information-outline',         label: 'Tentang' },
  { name: 'Profile',  component: ProfileScreen,  icon: 'account-circle',      iconOutline: 'account-circle-outline',      label: 'Profil' },
];

function TabNavigator({ onLogout }) {
  const { colors } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => {
        const tab = TABS.find(t => t.name === route.name);
        return {
          headerShown: false,
          tabBarStyle: [
            styles.tabBar,
            {
              backgroundColor: colors.bgCard,
              borderTopColor: colors.borderLight,
            },
          ],
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.textMuted,
          tabBarIcon: ({ focused, color }) => (
            <MaterialCommunityIcons
              name={focused ? tab.icon : tab.iconOutline}
              size={23}
              color={color}
            />
          ),
          tabBarLabel: ({ focused, color }) => (
            <Text style={[styles.tabLabel, { color, ...( focused ? FONTS.bold : FONTS.regular ) }]}>
              {tab.label}
            </Text>
          ),
        };
      }}
    >
      {TABS.map(tab => (
        <Tab.Screen key={tab.name} name={tab.name}>
          {(props) => <tab.component {...props} onLogout={onLogout} />}
        </Tab.Screen>
      ))}
    </Tab.Navigator>
  );
}

function AuthStack({ onLogin }) {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login">
        {(props) => <LoginScreen {...props} onLogin={onLogin} />}
      </Stack.Screen>
      <Stack.Screen name="Register" component={RegisterScreen} />
    </Stack.Navigator>
  );
}

export default function AppNavigator() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!isLoggedIn ? (
          <Stack.Screen name="Auth">
            {() => <AuthStack onLogin={() => setIsLoggedIn(true)} />}
          </Stack.Screen>
        ) : (
          <Stack.Screen name="Main">
            {() => <TabNavigator onLogout={() => setIsLoggedIn(false)} />}
          </Stack.Screen>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    height: 68,
    paddingBottom: 10,
    paddingTop: 6,
    elevation: 24,
    shadowOpacity: 0.12,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: -4 },
  },
  tabLabel: {
    fontSize: 9,
    marginTop: 1,
  },
});
