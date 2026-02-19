import React, { useRef } from 'react';
import { View, Text, StyleSheet, Pressable, Animated } from 'react-native';
import { Image } from 'expo-image';
import { BookOpen, Heart, CheckCircle } from 'lucide-react-native';
import Colors from '@/constants/colors';
import { Module } from '@/mocks/modules';
import { useApp } from '@/contexts/AppContext';

interface ModuleCardProps {
  module: Module;
  onPress: () => void;
  variant?: 'featured' | 'list';
}

const categoryColors: Record<string, string> = {
  Feeding: Colors.categoryFeeding,
  Care: Colors.categoryCare,
  Complications: Colors.categoryComplications,
  FAQ: Colors.categoryFAQ,
};

export default React.memo(function ModuleCard({ module, onPress, variant = 'list' }: ModuleCardProps) {
  const { isRead, isFavorite } = useApp();
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const read = isRead(module.id);
  const fav = isFavorite(module.id);

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.97,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 3,
      useNativeDriver: true,
    }).start();
  };

  if (variant === 'featured') {
    return (
      <Animated.View style={[styles.featuredCard, { transform: [{ scale: scaleAnim }] }]}>
        <Pressable
          onPress={onPress}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          testID={`featured-card-${module.id}`}
        >
          <Image
            source={{ uri: module.imageUrl }}
            style={styles.featuredImage}
            contentFit="cover"
            transition={300}
          />
          <View style={styles.featuredOverlay}>
            <View style={[styles.categoryBadge, { backgroundColor: categoryColors[module.category] || Colors.primary }]}>
              <Text style={styles.categoryText}>{module.category}</Text>
            </View>
            <View style={styles.featuredContent}>
              <Text style={styles.featuredTitle} numberOfLines={2}>{module.title}</Text>
              <Text style={styles.featuredSummary} numberOfLines={2}>{module.summary}</Text>
            </View>
            <View style={styles.featuredIcons}>
              {read && <CheckCircle size={16} color={Colors.success} />}
              {fav && <Heart size={16} color={Colors.error} fill={Colors.error} />}
            </View>
          </View>
        </Pressable>
      </Animated.View>
    );
  }

  return (
    <Animated.View style={[styles.listCard, { transform: [{ scale: scaleAnim }] }]}>
      <Pressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={styles.listPressable}
        testID={`module-card-${module.id}`}
      >
        <Image
          source={{ uri: module.imageUrl }}
          style={styles.listImage}
          contentFit="cover"
          transition={300}
        />
        <View style={styles.listContent}>
          <View style={styles.listHeader}>
            <View style={[styles.categoryDot, { backgroundColor: categoryColors[module.category] || Colors.primary }]} />
            <Text style={styles.listCategory}>{module.category}</Text>
            {read && <CheckCircle size={14} color={Colors.success} style={styles.statusIcon} />}
            {fav && <Heart size={14} color={Colors.error} fill={Colors.error} style={styles.statusIcon} />}
          </View>
          <Text style={styles.listTitle} numberOfLines={2}>{module.title}</Text>
          <Text style={styles.listSummary} numberOfLines={2}>{module.summary}</Text>
          <View style={styles.readMore}>
            <BookOpen size={13} color={Colors.primary} />
            <Text style={styles.readMoreText}>Read more</Text>
          </View>
        </View>
      </Pressable>
    </Animated.View>
  );
});

const styles = StyleSheet.create({
  featuredCard: {
    width: 280,
    marginRight: 16,
    borderRadius: 16,
    backgroundColor: Colors.surface,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  featuredImage: {
    width: '100%',
    height: 150,
  },
  featuredOverlay: {
    padding: 14,
  },
  categoryBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    marginBottom: 8,
  },
  categoryText: {
    color: Colors.white,
    fontSize: 11,
    fontWeight: '600' as const,
    letterSpacing: 0.3,
  },
  featuredContent: {
    flex: 1,
  },
  featuredTitle: {
    fontSize: 16,
    fontWeight: '700' as const,
    color: Colors.text,
    marginBottom: 4,
    lineHeight: 21,
  },
  featuredSummary: {
    fontSize: 13,
    color: Colors.textSecondary,
    lineHeight: 18,
  },
  featuredIcons: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 8,
  },
  listCard: {
    marginHorizontal: 20,
    marginBottom: 12,
    borderRadius: 14,
    backgroundColor: Colors.surface,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  listPressable: {
    flexDirection: 'row',
  },
  listImage: {
    width: 100,
    height: 120,
  },
  listContent: {
    flex: 1,
    padding: 12,
    justifyContent: 'center',
  },
  listHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  categoryDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  listCategory: {
    fontSize: 11,
    fontWeight: '600' as const,
    color: Colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  statusIcon: {
    marginLeft: 6,
  },
  listTitle: {
    fontSize: 15,
    fontWeight: '700' as const,
    color: Colors.text,
    marginBottom: 3,
    lineHeight: 20,
  },
  listSummary: {
    fontSize: 12,
    color: Colors.textMuted,
    lineHeight: 17,
    marginBottom: 6,
  },
  readMore: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  readMoreText: {
    fontSize: 12,
    color: Colors.primary,
    fontWeight: '600' as const,
  },
});
