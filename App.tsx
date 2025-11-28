import React from 'react';
import { View, Text, StyleSheet, StatusBar } from 'react-native';

export default function App() {
  return (
    <>
      <StatusBar backgroundColor="#2d0a3d" barStyle="light-content" />

      <View style={styles.container}>
        {/* Gradient-like background effect */}
        <View style={styles.gradientOverlay}></View>

        {/* Main content */}
        <View style={styles.content}>
          <Text style={styles.togetherText}>Together</Text>

          <View style={styles.heartContainer}>
            <Text style={styles.heart}>💕</Text>
          </View>

          <View style={styles.namesMainContainer}>
            <Text style={styles.firstName}>HIRAV</Text>
            <View style={styles.heartDivider}>
              <Text style={styles.smallHeart}>💖</Text>
            </View>
            <Text style={styles.secondName}>SUJAL</Text>
          </View>

          <Text style={styles.foreverText}>Forever & Always</Text>

          <View style={styles.romanticLine}></View>

          <Text style={styles.loveQuote}>
            "The best thing to hold onto in life is each other"
          </Text>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2d0a3d',
  },
  gradientOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#1a1a2e',
    opacity: 0.7,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
  togetherText: {
    fontSize: 18,
    color: '#ff6b9d',
    letterSpacing: 4,
    fontWeight: '300',
    marginBottom: 10,
  },
  heartContainer: {
    marginVertical: 15,
  },
  heart: {
    fontSize: 50,
  },
  namesMainContainer: {
    alignItems: 'center',
    marginVertical: 25,
  },
  firstName: {
    fontSize: 46,
    fontWeight: 'bold',
    color: '#ffffff',
    letterSpacing: 3,
    textShadowColor: '#ff6b9d',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 5,
  },
  heartDivider: {
    marginVertical: 8,
  },
  smallHeart: {
    fontSize: 24,
  },
  secondName: {
    fontSize: 46,
    fontWeight: 'bold',
    color: '#ffffff',
    letterSpacing: 3,
    textShadowColor: '#ff6b9d',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 5,
  },
  foreverText: {
    fontSize: 16,
    color: '#ff6b9d',
    letterSpacing: 3,
    fontWeight: '400',
    marginTop: 10,
  },
  romanticLine: {
    width: 120,
    height: 1,
    backgroundColor: '#ff6b9d',
    marginVertical: 30,
    opacity: 0.5,
  },
  loveQuote: {
    fontSize: 15,
    color: '#d8bfd8',
    textAlign: 'center',
    fontStyle: 'italic',
    lineHeight: 24,
    marginHorizontal: 20,
    fontWeight: '300',
  },
});