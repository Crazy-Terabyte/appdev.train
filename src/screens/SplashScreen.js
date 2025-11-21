import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Easing, ImageBackground } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MapPin, Sparkles } from 'lucide-react-native';

const quirkLines = [
  "Welcome, Wanderer! Contacting your local buddy to suggest places...",
  "Hey there, Explorer! Finding hidden gems in your area...",
  "Greetings, Adventure Seeker! Unlocking local secrets...",
  "Hello, Curious Soul! Mapping out your next vibe...",
  "Welcome, Trailblazer! Discovering local treasures...",
];

const SplashScreen = ({ navigation }) => {
  const bounceAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const dotsOpacity1 = useRef(new Animated.Value(1)).current;
  const dotsOpacity2 = useRef(new Animated.Value(0.3)).current;
  const dotsOpacity3 = useRef(new Animated.Value(0.3)).current;

  const randomLine = quirkLines[Math.floor(Math.random() * quirkLines.length)];

  useEffect(() => {
    // Bounce animation
    const bounceSequence = Animated.sequence([
      Animated.timing(bounceAnim, {
        toValue: -30,
        duration: 800,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(bounceAnim, {
        toValue: 0,
        duration: 800,
        easing: Easing.in(Easing.cubic),
        useNativeDriver: true,
      }),
    ]);

    const bounce = Animated.loop(bounceSequence);

    // Pulse animation
    const pulseSequence = Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 1.15,
        duration: 1000,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 1000,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }),
    ]);

    const pulse = Animated.loop(pulseSequence);

    // Rotation
    Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 4000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();

    // Text fade in
    Animated.timing(opacityAnim, {
      toValue: 1,
      duration: 1200,
      useNativeDriver: true,
    }).start();

    // Dots animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(dotsOpacity1, {
          toValue: 0.3,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.timing(dotsOpacity2, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.timing(dotsOpacity3, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.timing(dotsOpacity1, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.timing(dotsOpacity2, {
          toValue: 0.3,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.timing(dotsOpacity3, {
          toValue: 0.3,
          duration: 400,
          useNativeDriver: true,
        }),
      ])
    ).start();

    bounce.start();
    pulse.start();

    // Navigate after 4 seconds
    const timer = setTimeout(() => {
      navigation.replace('Home');
    }, 4000);

    return () => clearTimeout(timer);
  }, [navigation, bounceAnim, scaleAnim, opacityAnim, rotateAnim, dotsOpacity1, dotsOpacity2, dotsOpacity3]);

  const rotateInterpolate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.bgGradient} />
      <View style={styles.content}>
        {/* Mascot Container */}
        <View style={styles.mascotWrapper}>
          {/* Rotating Sparkles */}
          <Animated.View
            style={[
              styles.sparklesContainer,
              { transform: [{ rotate: rotateInterpolate }] },
            ]}
          >
            <View style={styles.sparklePos1}>
              <Sparkles size={32} color="#FCD34D" strokeWidth={2} />
            </View>
            <View style={styles.sparklePos2}>
              <Sparkles size={28} color="#FBBF24" strokeWidth={2} />
            </View>
          </Animated.View>

          {/* Pulsing Glow Background */}
          <Animated.View
            style={[
              styles.glow,
              { transform: [{ scale: scaleAnim }] },
            ]}
          />

          {/* Bouncing Mascot */}
          <Animated.View
            style={[
              styles.mascot,
              {
                transform: [
                  { translateY: bounceAnim },
                  { scale: scaleAnim },
                ],
              },
            ]}
          >
            <MapPin size={70} color="#4F46E5" strokeWidth={1.5} />
          </Animated.View>
        </View>

        {/* Quirky Line Text */}
        <Animated.View style={[styles.textContainer, { opacity: opacityAnim }]}>
          <Text style={styles.quirkLine}>{randomLine}</Text>
        </Animated.View>

        {/* Loading Dots */}
        <View style={styles.dotsContainer}>
          <Animated.View style={[styles.dot, { opacity: dotsOpacity1 }]} />
          <Animated.View style={[styles.dot, { opacity: dotsOpacity2 }]} />
          <Animated.View style={[styles.dot, { opacity: dotsOpacity3 }]} />
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#6366F1',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bgGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#6366F1',
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    paddingHorizontal: 40,
    zIndex: 1,
  },
  mascotWrapper: {
    width: 200,
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 50,
    position: 'relative',
  },
  sparklesContainer: {
    position: 'absolute',
    width: 200,
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sparklePos1: {
    position: 'absolute',
    top: 10,
    right: 20,
  },
  sparklePos2: {
    position: 'absolute',
    bottom: 30,
    left: 15,
  },
  mascot: {
    width: 120,
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 60,
    borderWidth: 2.5,
    borderColor: 'rgba(255, 255, 255, 0.4)',
    zIndex: 2,
  },
  glow: {
    position: 'absolute',
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: 'rgba(79, 70, 229, 0.25)',
    zIndex: 1,
  },
  textContainer: {
    marginBottom: 60,
    width: '100%',
  },
  quirkLine: {
    fontSize: 17,
    fontWeight: '600',
    color: 'white',
    textAlign: 'center',
    lineHeight: 26,
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: 'white',
    marginHorizontal: 6,
  },
});

export default SplashScreen;