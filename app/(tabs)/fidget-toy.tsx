import { ThemedView } from '@/components/themed-view';
import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  StyleSheet,
  Text,
  TouchableWithoutFeedback,
  View,
} from 'react-native';

type DaisyProps = {
  startX: number;
  startY: number;
  size: number;
  color: string;
  delay?: number;
};

// ✨ Minimalist Daisy component (typed for TS and JS-driver safe)
const Daisy: React.FC<DaisyProps> = ({ startX, startY, size, color, delay = 0 }) => {
  const drift = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const seq = Animated.sequence([
      Animated.timing(drift, {
        toValue: 1,
        duration: 4000 + Math.round(Math.random() * 2000),
        delay,
        easing: Easing.inOut(Easing.sin),
        useNativeDriver: false,
      }),
      Animated.timing(drift, {
        toValue: 0,
        duration: 4000 + Math.round(Math.random() * 2000),
        easing: Easing.inOut(Easing.sin),
        useNativeDriver: false,
      }),
    ]);

    const loop = Animated.loop(seq);
    loop.start();
    return () => loop.stop();
  }, [drift, delay]);

  const translateX = drift.interpolate({
    inputRange: [0, 1],
    outputRange: [-6, 6],
  });

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.daisy,
        { left: startX, top: startY, width: size, height: size, transform: [{ translateX }] },
      ]}
    >
      <View
        style={[
          styles.daisyPetals,
          { width: size, height: size, borderRadius: size * 0.35, backgroundColor: color },
        ]}
      />
      <View
        style={[
          styles.daisyCenter,
          {
            width: size * 0.44,
            height: size * 0.44,
            borderRadius: (size * 0.44) / 2,
            top: size * 0.28,
            left: size * 0.28,
          },
        ]}
      />
    </Animated.View>
  );
};

export default function FidgetToyScreen() {
  const scale = useRef(new Animated.Value(1)).current;
  const rotation = useRef(new Animated.Value(0)).current;
  const glow = useRef(new Animated.Value(0)).current;
  const messageOpacity = useRef(new Animated.Value(0)).current;
  const messageY = useRef(new Animated.Value(0)).current;

  const [messageIndex, setMessageIndex] = useState(0);
  const [message, setMessage] = useState('');

  const affirmations = [
    "You’re doing just fine, sunshine 🌼",
    "Little steps still count, darling ☁️",
    "Glow at your own pace 🌞",
    "Soft hearts are strong too 💛",
    "You make cloudy days kinder 🌤️",
    "Keep blooming, even quietly 🌸",
    "The world needs your light 🌍✨",
    "Breathe. You’re safe here 🌷",
    "You’re a whole sunrise in motion 🌅",
    "Stay golden, lovely soul 🍯",
  ];

  useEffect(() => {
    Animated.loop(
      Animated.timing(rotation, {
        toValue: 1,
        duration: 4000,
        easing: Easing.linear,
        useNativeDriver: false,
      })
    ).start();
  }, [rotation]);

  const handlePressIn = () => {
    // Animate sun
    Animated.parallel([
      Animated.spring(scale, { toValue: 1.3, useNativeDriver: false }),
      Animated.timing(glow, { toValue: 1, duration: 200, useNativeDriver: false }),
    ]).start();

    // Trigger next message
    const nextIndex = (messageIndex + 1) % affirmations.length;
    setMessage(affirmations[nextIndex]);
    setMessageIndex(nextIndex);

    // Reset animation values
    messageY.setValue(0);
    messageOpacity.setValue(1);

    Animated.parallel([
      Animated.timing(messageY, {
        toValue: -100,
        duration: 2000,
        easing: Easing.out(Easing.quad),
        useNativeDriver: false,
      }),
      Animated.timing(messageOpacity, {
        toValue: 0,
        duration: 2000,
        useNativeDriver: false,
      }),
    ]).start();
  };

  const handlePressOut = () => {
    Animated.parallel([
      Animated.spring(scale, { toValue: 1, friction: 4, useNativeDriver: false }),
      Animated.timing(glow, { toValue: 0, duration: 300, useNativeDriver: false }),
    ]).start();
  };

  const spin = rotation.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });
  const glowColor = glow.interpolate({ inputRange: [0, 1], outputRange: ['#FFD700', '#FFF9C4'] });

  const daisies = [
    { x: 24, y: 520, size: 18, color: '#FFFFFF', delay: 0 },
    { x: 64, y: 528, size: 22, color: '#FFF7E6', delay: 250 },
    { x: 110, y: 514, size: 20, color: '#FFF0F0', delay: 500 },
    { x: 156, y: 525, size: 16, color: '#FFF7E6', delay: 750 },
    { x: 204, y: 518, size: 21, color: '#FFFFFF', delay: 200 },
    { x: 250, y: 526, size: 17, color: '#FFF0F0', delay: 450 },
    { x: 300, y: 519, size: 19, color: '#FFF7E6', delay: 700 },
    { x: 350, y: 524, size: 15, color: '#FFFFFF', delay: 950 },
  ];

  return (
    <ThemedView style={styles.container}>
      <View style={styles.gradientTop} />
      <View style={styles.gradientBottom} />
      <View style={styles.gradientOverlay} />

      <View style={styles.hill1} />
      <View style={styles.hill2} />

      {daisies.map((d, i) => (
        <Daisy key={i} startX={d.x} startY={d.y} size={d.size} color={d.color} delay={d.delay} />
      ))}

      {/* floating message */}
      {message !== '' && (
        <Animated.Text
          style={[
            styles.message,
            { opacity: messageOpacity, transform: [{ translateY: messageY }] },
          ]}
        >
          {message}
        </Animated.Text>
      )}

      {/* sun */}
      <TouchableWithoutFeedback onPressIn={handlePressIn} onPressOut={handlePressOut}>
        <Animated.View style={[styles.sun, { transform: [{ scale }], backgroundColor: glowColor }]}>
          <Animated.View style={[styles.rays, { transform: [{ rotate: spin }] }]} />
          <View style={styles.faceContainer}>
            <Text style={styles.eye}>˘◡˘</Text>
          </View>
          <View style={styles.blushContainer}>
            <View style={styles.blush} />
            <View style={styles.blush} />
          </View>
        </Animated.View>
      </TouchableWithoutFeedback>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },

  gradientTop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '60%',
    backgroundColor: '#B3E5FC',
  },
  gradientBottom: {
    position: 'absolute',
    top: '40%',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#FFF3E0',
  },
  gradientOverlay: {
    position: 'absolute',
    top: '35%',
    left: 0,
    right: 0,
    height: 140,
    backgroundColor: 'rgba(243,230,210,0.5)',
    borderTopLeftRadius: 80,
    borderTopRightRadius: 80,
  },

  hill1: {
    position: 'absolute',
    bottom: -20,
    width: 520,
    height: 260,
    borderRadius: 260,
    backgroundColor: '#9BE3A2',
  },
  hill2: {
    position: 'absolute',
    bottom: -40,
    width: 480,
    height: 220,
    borderRadius: 220,
    backgroundColor: '#7FD184',
  },

  daisy: { position: 'absolute', justifyContent: 'center', alignItems: 'center' },
  daisyPetals: { position: 'absolute' },
  daisyCenter: { position: 'absolute', backgroundColor: '#FFD700' },

  sun: {
    width: 130,
    height: 130,
    borderRadius: 65,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#FFD700',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.7,
    shadowRadius: 15,
    elevation: 10,
    zIndex: 10,
  },
  rays: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderWidth: 12,
    borderColor: 'rgba(255, 223, 0, 0.5)',
    borderRadius: 90,
  },
  faceContainer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
  eye: { fontSize: 26, color: '#222', fontWeight: 'bold' },
  blushContainer: {
    position: 'absolute',
    bottom: 35,
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: 80,
  },
  blush: { width: 16, height: 10, borderRadius: 10, backgroundColor: '#FFB6C1', opacity: 0.7 },

  message: {
    position: 'absolute',
    top: '42%',
    fontSize: 18,
    textAlign: 'center',
    color: '#fff8dc',
    fontWeight: '600',
    textShadowColor: 'rgba(0,0,0,0.2)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
});
