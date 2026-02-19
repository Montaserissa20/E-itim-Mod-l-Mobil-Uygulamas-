import React, { useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, FlatList, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Heart, BookOpen, Shield, ArrowRight } from 'lucide-react-native';
import Colors from '@/constants/colors';
import { modules } from '@/mocks/modules';
import { useApp } from '@/contexts/AppContext';
import ModuleCard from '@/components/ModuleCard';

const featuredModules = modules.filter((m) => m.featured);

export default function HomeScreen() {
  const router = useRouter();
  const { readModules, favorites } = useApp();

  const handleModulePress = useCallback((moduleId: string) => {
    router.push(`/module/${moduleId}` as any);
  }, [router]);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <LinearGradient
        colors={['#E0F7FA', '#F0F9FB', Colors.background]}
        style={styles.heroGradient}
      >
        <View style={styles.heroContent}>
          <View style={styles.heroIcon}>
            <Shield size={28} color={Colors.primary} />
          </View>
          <Text style={styles.heroTitle}>Children's G-Tube{'\n'}Care & Feeding</Text>
          <Text style={styles.heroSubtitle}>
            Your trusted guide to gastrostomy care. Learn at your own pace through short, expert-reviewed modules.
          </Text>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <BookOpen size={18} color={Colors.primary} />
            <Text style={styles.statNumber}>{readModules.length}/{modules.length}</Text>
            <Text style={styles.statLabel}>Completed</Text>
          </View>
          <View style={styles.statCard}>
            <Heart size={18} color={Colors.error} />
            <Text style={styles.statNumber}>{favorites.length}</Text>
            <Text style={styles.statLabel}>Favorites</Text>
          </View>
          <Pressable style={styles.statCard} onPress={() => router.push('/(tabs)/quiz' as any)}>
            <View style={styles.quizBadge}>
              <Text style={styles.quizBadgeText}>?</Text>
            </View>
            <Text style={styles.statNumber}>Quiz</Text>
            <Text style={styles.statLabel}>Test yourself</Text>
          </Pressable>
        </View>
      </LinearGradient>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Featured Modules</Text>
        <Pressable onPress={() => router.push('/(tabs)/modules' as any)} style={styles.seeAll}>
          <Text style={styles.seeAllText}>See all</Text>
          <ArrowRight size={14} color={Colors.primary} />
        </Pressable>
      </View>

      <FlatList
        data={featuredModules}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.featuredList}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ModuleCard
            module={item}
            variant="featured"
            onPress={() => handleModulePress(item.id)}
          />
        )}
      />

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>All Modules</Text>
      </View>

      {modules.slice(0, 4).map((mod) => (
        <ModuleCard
          key={mod.id}
          module={mod}
          variant="list"
          onPress={() => handleModulePress(mod.id)}
        />
      ))}

      <Pressable
        style={styles.viewAllButton}
        onPress={() => router.push('/(tabs)/modules' as any)}
      >
        <Text style={styles.viewAllText}>View All Modules</Text>
        <ArrowRight size={16} color={Colors.primary} />
      </Pressable>

      <View style={styles.bottomSpacer} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  heroGradient: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 20,
  },
  heroContent: {
    marginBottom: 20,
  },
  heroIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: 'rgba(8, 145, 178, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: '800' as const,
    color: Colors.text,
    lineHeight: 34,
    marginBottom: 8,
  },
  heroSubtitle: {
    fontSize: 15,
    color: Colors.textSecondary,
    lineHeight: 22,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderRadius: 14,
    padding: 14,
    alignItems: 'center',
    gap: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  statNumber: {
    fontSize: 18,
    fontWeight: '800' as const,
    color: Colors.text,
  },
  statLabel: {
    fontSize: 11,
    color: Colors.textMuted,
    fontWeight: '500' as const,
  },
  quizBadge: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: Colors.accentLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quizBadgeText: {
    fontSize: 13,
    fontWeight: '800' as const,
    color: Colors.accent,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 24,
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700' as const,
    color: Colors.text,
  },
  seeAll: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  seeAllText: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '600' as const,
  },
  featuredList: {
    paddingHorizontal: 20,
  },
  viewAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginHorizontal: 20,
    marginTop: 8,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: Colors.primaryFaded,
  },
  viewAllText: {
    fontSize: 15,
    fontWeight: '600' as const,
    color: Colors.primary,
  },
  bottomSpacer: {
    height: 30,
  },
});
