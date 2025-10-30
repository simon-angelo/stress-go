import { ThemedView } from '@/components/themed-view';
import React, { useEffect, useState } from 'react';
import {
  Animated,
  Easing,
  StyleSheet,
  Text,
  TouchableWithoutFeedback,
  View,
} from 'react-native';

export default function FidgetToyScreen() {
  const [scale] = useState(new Animated.Value(1));
  const [rotation] = useState(new Animated.Value(0));
  const [glow] = useState(new Animated.Value(0));

  // 🌞 Continuous spinning rays
  useEffect(() => {
    Animated.loop(
      Animated.timing(rotation, {
        toValue: 1,
        duration: 4000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();
  }, []);

  const handlePressIn = () => {
    Animated.parallel([
      Animated.spring(scale, {
        toValue: 1.3,
        useNativeDriver: true,
      }),
      Animated.timing(glow, {
        toValue: 1,
        duration: 200,
        useNativeDriver: false,
      }),
    ]).start();
  };

  const handlePressOut = () => {
    Animated.parallel([
      Animated.spring(scale, {
        toValue: 1,
        friction: 4,
        useNativeDriver: true,
      }),
      Animated.timing(glow, {
        toValue: 0,
        duration: 300,
        useNativeDriver: false,
      }),
    ]).start();
  };

  const spin = rotation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const glowColor = glow.interpolate({
    inputRange: [0, 1],
    outputRange: ['#FFD700', '#FFF9C4'],
  });

  return (
    <ThemedView style={styles.container}>
      <TouchableWithoutFeedback onPressIn={handlePressIn} onPressOut={handlePressOut}>
        <Animated.View
          style={[
            styles.sun,
            {
              transform: [{ scale }],
              backgroundColor: glowColor,
            },
          ]}
        >
          {/* Rotating Rays */}
          <Animated.View
            style={[
              styles.rays,
              {
                transform: [{ rotate: spin }],
              },
            ]}
          />

          {/* Face */}
          <View style={styles.faceContainer}>
            <Text style={styles.eye}>˘◡˘</Text>
          </View>
          <Text style={styles.mouth}>♡</Text>
        </Animated.View>
      </TouchableWithoutFeedback>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFBEA',
  },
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
  },
  rays: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderWidth: 12,
    borderColor: 'rgba(255, 223, 0, 0.5)',
    borderRadius: 90,
  },
  faceContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  eye: {
    fontSize: 26,
    color: '#222',
    fontWeight: 'bold',
  },
  mouth: {
    fontSize: 20,
    color: '#FF69B4',
    marginTop: -6,
  },
});
