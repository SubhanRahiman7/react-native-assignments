import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { Colors } from '@/constants/colors';
import type { Product } from '@/data/products';

type ProductCardProps = {
  product: Product;
  onAdd: (product: Product) => void;
};

export default function ProductCard({ product, onAdd }: ProductCardProps) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: product.image }} style={styles.image} resizeMode="contain" />
      <Text style={styles.name} numberOfLines={2}>
        {product.name}
      </Text>
      <Text style={styles.quantity}>{product.quantity}</Text>
      <View style={styles.footer}>
        <Text style={styles.price}>₹{product.price}</Text>
        <Pressable
          style={({ pressed }) => [styles.addButton, pressed && styles.pressed]}
          onPress={() => onAdd(product)}
          accessibilityRole="button"
          accessibilityLabel={`Add ${product.name}`}>
          <Text style={styles.addText}>ADD</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 14,
    padding: 12,
    gap: 6,
  },
  image: {
    width: '100%',
    height: 100,
    borderRadius: 8,
    backgroundColor: Colors.background,
  },
  name: {
    color: Colors.text,
    fontSize: 15,
    fontWeight: '600',
    lineHeight: 20,
    // Keeps cards the same height for one-line and two-line names.
    minHeight: 40,
  },
  quantity: {
    color: Colors.textMuted,
    fontSize: 13,
  },
  footer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 6,
  },
  price: {
    color: Colors.text,
    fontSize: 16,
    fontWeight: '700',
  },
  addButton: {
    borderWidth: 1,
    borderColor: Colors.primary,
    backgroundColor: Colors.primaryLight,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  pressed: {
    opacity: 0.7,
  },
  addText: {
    color: Colors.primary,
    fontSize: 14,
    fontWeight: '800',
  },
});
