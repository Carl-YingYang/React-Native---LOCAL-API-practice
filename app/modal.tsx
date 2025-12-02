import { Link } from 'expo-router';
import { StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function ModalScreen() {
  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.emoji}>📦</ThemedText>
      <ThemedText type="title">This is a modal</ThemedText>
      <ThemedText type="default" style={styles.subtitle}>
        Use this space for quick actions or info.
      </ThemedText>

      <Link href="/" dismissTo style={styles.link}>
        <ThemedText type="link">🏠 Go to home screen</ThemedText>
      </Link>

      <Link href="/newScreen" dismissTo style={styles.link}>
        <ThemedText type="link">🧪 Go to blank screen</ThemedText>
      </Link>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 30,
  },
  emoji: {
    fontSize: 64,
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30,
  },
  link: {
    marginTop: 15,
    paddingVertical: 15,
  },
});