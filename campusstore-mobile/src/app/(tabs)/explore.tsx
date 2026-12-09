import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Colors } from '@/constants/colors';

export default function ExploreScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Explore Campus</Text>
        <Text style={styles.body}>
          CampusStore helps you browse everyday campus essentials before your next lecture, lab or
          late-night study session.
        </Text>
        <Text style={styles.body}>Open the Home tab to start browsing by category.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    padding: 16,
    gap: 12,
  },
  title: {
    color: Colors.primary,
    fontSize: 24,
    fontWeight: '800',
  },
  body: {
    color: Colors.text,
    fontSize: 16,
    lineHeight: 24,
  },
});
