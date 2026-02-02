import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ActivityIndicator, ScrollView, Platform } from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';

const API_URL = Platform.OS === 'android' ? 'http://10.0.2.2:8000/generate' : 'http://localhost:8000/generate';

export default function App() {
  const [rawPrompt, setRawPrompt] = useState('');
  const [optimizedPrompt, setOptimizedPrompt] = useState('');
  const [loading, setLoading] = useState(false);

  const handleOptimize = async () => {
    if (!rawPrompt.trim()) return;
    setLoading(true);
    setOptimizedPrompt('');
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ raw_prompt: rawPrompt }),
      });
      const data = await response.json();
      if (data.optimized_prompt) {
        setOptimizedPrompt(data.optimized_prompt);
      } else {
        setOptimizedPrompt('Error: Could not generate prompt.');
      }
    } catch (error) {
      setOptimizedPrompt(`Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#0f0c29', '#302b63', '#24243e']}
        style={styles.background}
      />
      {/* "Running Waves" effect simulated with a second gradient overlay or animated component could go here. 
          For MVP/v1, we use a rich gradient. */}

      <View style={styles.contentContainer}>
        <Text style={styles.title}>Prompt Writer</Text>

        <BlurView intensity={80} tint="dark" style={styles.glassCard}>
          <TextInput
            style={styles.input}
            placeholder="Enter your raw prompt here..."
            placeholderTextColor="rgba(255,255,255,0.5)"
            multiline
            value={rawPrompt}
            onChangeText={setRawPrompt}
          />
        </BlurView>

        <TouchableOpacity
          style={styles.button}
          onPress={handleOptimize}
          activeOpacity={0.8}
          disabled={loading}
        >
          <LinearGradient
            colors={['#4c669f', '#3b5998', '#192f6a']}
            style={styles.buttonGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>Optimize</Text>
            )}
          </LinearGradient>
        </TouchableOpacity>

        {optimizedPrompt ? (
          <BlurView intensity={60} tint="dark" style={[styles.glassCard, styles.resultCard]}>
            <Text style={styles.resultLabel}>Optimized Prompt:</Text>
            <ScrollView style={styles.resultScroll}>
              <Text style={styles.resultText}>{optimizedPrompt}</Text>
            </ScrollView>
          </BlurView>
        ) : null}
      </View>
      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    alignItems: 'center',
    justifyContent: 'center',
  },
  background: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
  },
  contentContainer: {
    width: '90%',
    maxWidth: 600,
    alignItems: 'center',
    zIndex: 1,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 30,
    letterSpacing: 1,
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  glassCard: {
    width: '100%',
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    marginBottom: 20,
  },
  input: {
    color: '#fff',
    fontSize: 16,
    padding: 20,
    minHeight: 120,
    textAlignVertical: 'top',
  },
  button: {
    width: '100%',
    borderRadius: 30,
    overflow: 'hidden',
    marginBottom: 20,
    elevation: 5,
    shadowColor: '#4c669f',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  buttonGradient: {
    paddingVertical: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  resultCard: {
    marginTop: 10,
    maxHeight: 300,
  },
  resultLabel: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 12,
    marginTop: 15,
    marginLeft: 20,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  resultScroll: {
    padding: 20,
    paddingTop: 5,
  },
  resultText: {
    color: '#fff',
    fontSize: 16,
    lineHeight: 24,
  },
});
