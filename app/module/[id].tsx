import React, { useMemo, useRef, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Animated } from 'react-native';
import { useLocalSearchParams, Stack } from 'expo-router';
import { Image } from 'expo-image';
import { Heart, CheckCircle, BookOpen } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import Colors from '@/constants/colors';
import { modules } from '@/mocks/modules';
import { useApp } from '@/contexts/AppContext';

const categoryColors: Record<string, string> = {
  Feeding: Colors.categoryFeeding,
  Care: Colors.categoryCare,
  Complications: Colors.categoryComplications,
  FAQ: Colors.categoryFAQ,
};

export default function ModuleDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { isRead, isFavorite, toggleRead, toggleFavorite } = useApp();

  const mod = useMemo(() => modules.find((m) => m.id === id), [id]);

  const readScale = useRef(new Animated.Value(1)).current;
  const favScale = useRef(new Animated.Value(1)).current;

  const animateButton = useCallback((anim: Animated.Value) => {
    Animated.sequence([
      Animated.spring(anim, { toValue: 0.9, useNativeDriver: true }),
      Animated.spring(anim, { toValue: 1, friction: 3, useNativeDriver: true }),
    ]).start();
  }, []);

  const handleToggleRead = useCallback(() => {
    if (!mod) return;
    animateButton(readScale);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    toggleRead(mod.id);
  }, [mod, toggleRead, animateButton, readScale]);

  const handleToggleFavorite = useCallback(() => {
    if (!mod) return;
    animateButton(favScale);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    toggleFavorite(mod.id);
  }, [mod, toggleFavorite, animateButton, favScale]);

  if (!mod) {
    return (
      <View style={styles.errorContainer}>
        <Stack.Screen options={{ title: 'Not Found' }} />
        <BookOpen size={48} color={Colors.textMuted} />
        <Text style={styles.errorTitle}>Module not found</Text>
        <Text style={styles.errorSubtitle}>This module may have been removed.</Text>
      </View>
    );
  }

  const read = isRead(mod.id);
  const fav = isFavorite(mod.id);

  const paragraphs = mod.content.split('\n').filter((p) => p.trim());

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Stack.Screen options={{ title: mod.title, headerBackTitle: 'Back' }} />

      <Image
        source={{ uri: mod.imageUrl }}
        style={styles.coverImage}
        contentFit="cover"
        transition={300}
      />

      <View style={styles.content}>
        <View style={[styles.categoryBadge, { backgroundColor: categoryColors[mod.category] || Colors.primary }]}>
          <Text style={styles.categoryText}>{mod.category}</Text>
        </View>

        <Text style={styles.title}>{mod.title}</Text>
        <Text style={styles.summary}>{mod.summary}</Text>

        <View style={styles.actions}>
          <Animated.View style={[styles.actionWrap, { transform: [{ scale: readScale }] }]}>
            <Pressable
              style={[styles.actionButton, read && styles.actionButtonActive]}
              onPress={handleToggleRead}
              testID="mark-read"
            >
              <CheckCircle size={18} color={read ? Colors.white : Colors.success} />
              <Text style={[styles.actionText, read && styles.actionTextActive]}>
                {read ? 'Completed' : 'Mark as Read'}
              </Text>
            </Pressable>
          </Animated.View>

          <Animated.View style={[styles.actionWrap, { transform: [{ scale: favScale }] }]}>
            <Pressable
              style={[styles.actionButton, fav && styles.actionButtonFav]}
              onPress={handleToggleFavorite}
              testID="toggle-favorite"
            >
              <Heart size={18} color={fav ? Colors.white : Colors.error} fill={fav ? Colors.white : 'none'} />
              <Text style={[styles.actionText, fav && styles.actionTextActive]}>
                {fav ? 'Favorited' : 'Add to Favorites'}
              </Text>
            </Pressable>
          </Animated.View>
        </View>

        <View style={styles.divider} />

        <View style={styles.bodyContent}>
          {paragraphs.map((paragraph, index) => {
            const isBullet = paragraph.trim().startsWith('•');
            const isNumbered = /^\d+\./.test(paragraph.trim());
            const isHeading = paragraph.trim().endsWith(':') && paragraph.trim().length < 60;

            if (isHeading) {
              return (
                <Text key={index} style={styles.contentHeading}>
                  {paragraph.trim()}
                </Text>
              );
            }

            if (isBullet) {
              return (
                <View key={index} style={styles.bulletRow}>
                  <View style={styles.bulletDot} />
                  <Text style={styles.bulletText}>{paragraph.trim().slice(1).trim()}</Text>
                </View>
              );
            }

            if (isNumbered) {
              const match = paragraph.trim().match(/^(\d+)\.\s*(.*)/);
              return (
                <View key={index} style={styles.numberedRow}>
                  <View style={styles.numberCircle}>
                    <Text style={styles.numberText}>{match?.[1]}</Text>
                  </View>
                  <Text style={styles.numberedText}>{match?.[2]}</Text>
                </View>
              );
            }

            return (
              <Text key={index} style={styles.bodyParagraph}>
                {paragraph.trim()}
              </Text>
            );
          })}
        </View>
      </View>

      <View style={styles.bottomSpacer} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  coverImage: {
    width: '100%',
    height: 220,
  },
  content: {
    padding: 20,
  },
  categoryBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
    marginBottom: 12,
  },
  categoryText: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: '600' as const,
    letterSpacing: 0.3,
  },
  title: {
    fontSize: 24,
    fontWeight: '800' as const,
    color: Colors.text,
    lineHeight: 30,
    marginBottom: 8,
  },
  summary: {
    fontSize: 15,
    color: Colors.textSecondary,
    lineHeight: 22,
    marginBottom: 20,
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
  },
  actionWrap: {
    flex: 1,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: Colors.surface,
    borderWidth: 1.5,
    borderColor: Colors.border,
  },
  actionButtonActive: {
    backgroundColor: Colors.success,
    borderColor: Colors.success,
  },
  actionButtonFav: {
    backgroundColor: Colors.error,
    borderColor: Colors.error,
  },
  actionText: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: Colors.text,
  },
  actionTextActive: {
    color: Colors.white,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginVertical: 24,
  },
  bodyContent: {
    gap: 8,
  },
  contentHeading: {
    fontSize: 17,
    fontWeight: '700' as const,
    color: Colors.text,
    marginTop: 12,
    marginBottom: 4,
  },
  bodyParagraph: {
    fontSize: 15,
    color: Colors.textSecondary,
    lineHeight: 24,
    marginBottom: 4,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingLeft: 4,
    gap: 10,
    marginBottom: 2,
  },
  bulletDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.primary,
    marginTop: 8,
  },
  bulletText: {
    flex: 1,
    fontSize: 15,
    color: Colors.textSecondary,
    lineHeight: 23,
  },
  numberedRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    marginBottom: 4,
    paddingLeft: 4,
  },
  numberCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.primaryFaded,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 1,
  },
  numberText: {
    fontSize: 12,
    fontWeight: '700' as const,
    color: Colors.primary,
  },
  numberedText: {
    flex: 1,
    fontSize: 15,
    color: Colors.textSecondary,
    lineHeight: 23,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
    padding: 40,
    gap: 10,
  },
  errorTitle: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: Colors.text,
  },
  errorSubtitle: {
    fontSize: 14,
    color: Colors.textMuted,
  },
  bottomSpacer: {
    height: 40,
  },
});
