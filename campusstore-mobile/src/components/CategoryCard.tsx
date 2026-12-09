import { Image, Pressable, StyleSheet, Text } from 'react-native';

import { Colors } from '@/constants/colors';
import type { Category } from '@/data/categories';

type CategoryCardProps = {
  category: Category;
  onPress: (category: Category) => void;
};

export default function CategoryCard({ category, onPress }: CategoryCardProps) {
  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      onPress={() => onPress(category)}
      accessibilityRole="button"
      accessibilityLabel={`Open ${category.name}`}>
      <Image source={{ uri: category.image }} style={styles.image} resizeMode="cover" />
      <Text style={styles.name}>{category.name}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 14,
    padding: 14,
    gap: 10,
  },
  pressed: {
    opacity: 0.7,
  },
  image: {
    width: '100%',
    height: 90,
    borderRadius: 8,
    backgroundColor: Colors.background,
  },
  name: {
    color: Colors.text,
    fontSize: 15,
    fontWeight: '600',
    textAlign: 'center',
  },
});
