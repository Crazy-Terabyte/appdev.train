import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Easing } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const LoadingScreen = ({ navigation, route }) => {
  // Safely get params with a fallback
  const { vibe } = route.params || { vibe: 'Adventure' };
  
  // Animation Values
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const opacityAnim = useRef(new Animated.Value(0.3)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // 1. Start the Pulse Animation Loop
    const pulse = Animated.loop(
      Animated.parallel([
        Animated.sequence([
          Animated.timing(scaleAnim, {
            toValue: 1.2,
            duration: 1000,
            useNativeDriver: true,
            easing: Easing.inOut(Easing.ease),
          }),
          Animated.timing(scaleAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
            easing: Easing.inOut(Easing.ease),
          }),
        ]),
        Animated.sequence([
          Animated.timing(opacityAnim, {
            toValue: 0.6,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(opacityAnim, {
            toValue: 0.3,
            duration: 1000,
            useNativeDriver: true,
          }),
        ])
      ])
    );

    // 2. Start the Rotation Loop
    const spin = Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 3000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    );

    pulse.start();
    spin.start();

    // 3. Navigate to Recommendations after 3 seconds
    const timer = setTimeout(() => {
      navigation.replace('Recommendations', { vibe });
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigation, vibe]);

  // Interpolate rotation values
  const spinInterpolate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        
        {/* Animated Pulse Circle */}
        <View style={styles.animationContainer}>
          {/* Outer Rotating Ring */}
          <Animated.View 
            style={[
              styles.ring, 
              { transform: [{ rotate: spinInterpolate }] }
            ]} 
          />
          
          {/* Pulsing Core */}
          <Animated.View 
            style={[
              styles.core, 
              { 
                transform: [{ scale: scaleAnim }],
                opacity: opacityAnim 
              }
            ]} 
          />
          
          {/* Inner Dot */}
          <View style={styles.innerDot} />
        </View>

        {/* Text Content */}
        <View style={styles.textContainer}>
          <Text style={styles.title}>Curating Experience</Text>
          <Text style={styles.vibeText}>{vibe}</Text>
          <Text style={styles.subtitle}>
            AI is analyzing local heatmaps, reviews, and hidden gems...
          </Text>
        </View>

      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  animationContainer: {
    width: 200,
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 50,
  },
  ring: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    borderWidth: 4,
    borderColor: '#E2E8F0',
    borderTopColor: '#FB923C',
    borderRightColor: '#A855F7',
    opacity: 0.8,
  },
  core: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#818CF8',
  },
  innerDot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#111827',
    zIndex: 10,
  },
  textContainer: {
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  title: {
    fontSize: 14,
    textTransform: 'uppercase',
    letterSpacing: 2,
    fontWeight: '600',
    color: '#94A3B8',
    marginBottom: 8,
  },
  vibeText: {
    fontSize: 32,
    fontWeight: '800',
    color: '#1E293B',
    marginBottom: 16,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 24,
  },
});

export default LoadingScreen;