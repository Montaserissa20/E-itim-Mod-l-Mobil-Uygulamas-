import React, { useState, useMemo, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { Search, BookOpen } from 'lucide-react-native';
import Colors from '@/constants/colors';
import { modules, Category } from '@/mocks/modules';
import ModuleCard from '@/components/ModuleCard';
import CategoryFilter from '@/components/CategoryFilter';

export default function ModulesScreen() {
  const router = useRouter();
  const [search, setSearch] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);

  const filtered = useMemo(() => {
    let result = modules;
    if (selectedCategory) {
      result = result.filter((m) => m.category === selectedCategory);
    }
    if (search.trim()) {
      const q = search.toLowerCase().trim();
      result = result.filter(
        (m) =>
          m.title.toLowerCase().includes(q) ||
          m.summary.toLowerCase().includes(q)
      );
    }
    return result;
  }, [search, selectedCategory]);

  const handleModulePress = useCallback((moduleId: string) => {
    router.push(`/module/${moduleId}` as any);
  }, [router]);

  const renderEmpty = useCallback(() => (
    <View style={styles.emptyContainer}>
      <BookOpen size={48} color={Colors.textMuted} />
      <Text style={styles.emptyTitle}>No modules found</Text>
      <Text style={styles.emptySubtitle}>
        Try adjusting your search or filters
      </Text>
    </View>
  ), []);

  const renderItem = useCallback(({ item }: { item: typeof modules[0] }) => (
    <ModuleCard
      module={item}
      variant="list"
      onPress={() => handleModulePress(item.id)}
    />
  ), [handleModulePress]);

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Search size={18} color={Colors.textMuted} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search modules..."
            placeholderTextColor={Colors.textMuted}
            value={search}
            onChangeText={setSearch}
            testID="search-input"
          />
        </View>
      </View>

      <CategoryFilter selected={selectedCategory} onSelect={setSelectedCategory} />

      <Text style={styles.resultCount}>
        {filtered.length} module{filtered.length !== 1 ? 's' : ''}
      </Text>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListEmptyComponent={renderEmpty}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={filtered.length === 0 ? styles.emptyList : styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  searchContainer: {
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    gap: 10,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: Colors.text,
  },
  resultCount: {
    paddingHorizontal: 20,
    fontSize: 13,
    color: Colors.textMuted,
    fontWeight: '500' as const,
    marginBottom: 8,
  },
  list: {
    paddingBottom: 30,
  },
  emptyList: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  emptyContainer: {
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingVertical: 60,
    gap: 10,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: Colors.text,
  },
  emptySubtitle: {
    fontSize: 14,
    color: Colors.textMuted,
    textAlign: 'center',
    lineHeight: 20,
  },
});
