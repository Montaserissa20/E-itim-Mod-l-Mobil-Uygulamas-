import React, { useRef } from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView, Animated } from 'react-native';
import Colors from '@/constants/colors';
import { Category, categories } from '@/mocks/modules';

interface CategoryFilterProps {
  selected: Category | null;
  onSelect: (category: Category | null) => void;
}

const categoryColors: Record<string, string> = {
  Feeding: Colors.categoryFeeding,
  Care: Colors.categoryCare,
  Complications: Colors.categoryComplications,
  FAQ: Colors.categoryFAQ,
};

function FilterChip({ label, active, color, onPress }: { label: string; active: boolean; color: string; onPress: () => void }) {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  return (
    <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
      <Pressable
        onPress={onPress}
        onPressIn={() => Animated.spring(scaleAnim, { toValue: 0.93, useNativeDriver: true }).start()}
        onPressOut={() => Animated.spring(scaleAnim, { toValue: 1, friction: 3, useNativeDriver: true }).start()}
        style={[
          styles.chip,
          active ? { backgroundColor: color } : { backgroundColor: Colors.surface, borderColor: Colors.border, borderWidth: 1 },
        ]}
        testID={`filter-${label}`}
      >
        <Text style={[styles.chipText, active ? { color: Colors.white } : { color: Colors.textSecondary }]}>
          {label}
        </Text>
      </Pressable>
    </Animated.View>
  );
}

export default React.memo(function CategoryFilter({ selected, onSelect }: CategoryFilterProps) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.container}>
      <FilterChip
        label="All"
        active={selected === null}
        color={Colors.primary}
        onPress={() => onSelect(null)}
      />
      {categories.map((cat) => (
        <FilterChip
          key={cat}
          label={cat}
          active={selected === cat}
          color={categoryColors[cat]}
          onPress={() => onSelect(selected === cat ? null : cat)}
        />
      ))}
    </ScrollView>
  );
});

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    gap: 8,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600' as const,
  },
});
