// src/screens/SplashScreen.js
import React, { useRef } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { Video } from 'expo-av';

const { width, height } = Dimensions.get('window');

export default function SplashScreen({ onFinish }) {
  const videoRef = useRef(null);

  return (
    <View style={styles.container}>
      <Video
        ref={videoRef}
        source={{ uri: 'https://cavallery.id/wp-content/uploads/2025/12/logo-center-portrait.mp4' }}
        style={styles.video}
        resizeMode="cover"
        shouldPlay
        isLooping={false}
        onPlaybackStatusUpdate={(status) => {
          if (status.didJustFinish) onFinish();
        }}
        onError={() => onFinish()}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1208',
    alignItems: 'center',
    justifyContent: 'center',
  },
  video: {
    width,
    height,
  },
});
