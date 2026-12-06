import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../../context/AppContext';

const CATEGORIES = ['All', 'Watch', 'Wallet', 'Keys', 'Electronics', 'ID Card', 'Books', 'Other'];
const CAMPUSES = ['All', 'Old Campus', 'New Campus'];
const TYPES = ['All', 'Found', 'Lost'];

export default function HomeScreen() {
  const router = useRouter();
  const { currentUser, posts } = useApp();

  // Filter States
  const [searchQuery, setSearchQuery] = useState(''); // Keyword, classroom number, date/time
  const [selectedCampus, setSelectedCampus] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedType, setSelectedType] = useState('All');
  const [showFilters, setShowFilters] = useState(true);

  // Filtered Posts Logic
  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesCampus =
        selectedCampus === 'All' || post.campus === selectedCampus;
      const matchesCategory =
        selectedCategory === 'All' || post.category === selectedCategory;
      const matchesType =
        selectedType === 'All' || post.type === selectedType;

      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.description.toLowerCase().includes(q) ||
        post.location.toLowerCase().includes(q) ||
        post.dateTime.toLowerCase().includes(q);

      return matchesCampus && matchesCategory && matchesType && matchesSearch;
    });
  }, [posts, searchQuery, selectedCampus, selectedCategory, selectedType]);

  const renderPostItem = ({ item }) => {
    const isFound = item.type === 'Found';

    return (
      <View style={styles.postCard}>
        {/* Post Header: Username + Campus + Resolved Green Tick */}
        <View style={styles.postHeader}>
          <Pressable
            style={styles.authorRow}
            onPress={() => router.push(`/user/${item.authorUsername}`)}
          >
            <View style={styles.avatarCircle}>
              <Text style={styles.avatarLetter}>
                {item.authorUsername?.[0]?.toUpperCase()}
              </Text>
            </View>
            <View>
              <Text style={styles.username}>@{item.authorUsername}</Text>
              <Text style={styles.metaText}>
                {item.campus} • {item.dateTime}
              </Text>
            </View>
          </Pressable>

          <View style={styles.badgeRow}>
            {item.isResolved && (
              <View style={styles.resolvedBadge}>
                <Ionicons name="checkmark-circle" size={16} color="#15803D" />
                <Text style={styles.resolvedText}>Resolved</Text>
              </View>
            )}
            <View
              style={[
                styles.typeBadge,
                { backgroundColor: isFound ? '#DCFCE7' : '#FEE2E2' },
              ]}
            >
              <Text
                style={[
                  styles.typeBadgeText,
                  { color: isFound ? '#166534' : '#991B1B' },
                ]}
              >
                {item.type}
              </Text>
            </View>
          </View>
        </View>

        {/* Item Image (if present) */}
        {item.image && (
          <Image source={{ uri: item.image }} style={styles.postImage} />
        )}

        {/* Title, Category, Location & Description */}
        <View style={styles.postBody}>
          <View style={styles.titleRow}>
            <Text style={styles.postTitle}>{item.title}</Text>
            <Text style={styles.categoryTag}>{item.category}</Text>
          </View>

          <Text style={styles.locationText}>
            📍 {item.location}
          </Text>

          <Text style={styles.description}>{item.description}</Text>
        </View>

        {/* Footer Action Button */}
        <Pressable
          style={[
            styles.actionBtn,
            item.isResolved && styles.actionBtnDisabled,
          ]}
          onPress={() => router.push(`/item/${item.id}`)}
        >
          <Ionicons
            name={
              item.isResolved
                ? 'lock-closed-outline'
                : isFound
                ? 'chatbubble-ellipses-outline'
                : 'eye-outline'
            }
            size={18}
            color={item.isResolved ? '#475569' : '#FFFFFF'}
          />
          <Text
            style={[
              styles.actionBtnText,
              item.isResolved && { color: '#475569' },
            ]}
          >
            {item.isResolved
              ? 'Item Returned (Chat Closed)'
              : isFound
              ? 'Ask / Claim This Item'
              : 'View Details / Help'}
          </Text>
        </Pressable>
      </View>
    );
  };

  return (
    <View style={styles.screen}>
      {/* Top App Header */}
      <View style={styles.topBar}>
        <View>
          <Text style={styles.logoText}>Lost2Found</Text>
          <Text style={styles.subLogoText}>PUCIT Campus Feed</Text>
        </View>

        <Pressable
          style={styles.profilePill}
          onPress={() => router.push('/(tabs)/profile')}
        >
          <Ionicons name="person-circle-outline" size={22} color="#1E40AF" />
          <View>
            <Text style={styles.pillUsername}>
              @{currentUser?.username || 'guest'}
            </Text>
            <Text style={styles.pillDept}>
              {currentUser?.dept} • {currentUser?.campus}
            </Text>
          </View>
        </Pressable>
      </View>

      {/* Search & Toggle Filters Bar */}
      <View style={styles.searchSection}>
        <View style={styles.searchBox}>
          <Ionicons name="search" size={18} color="#64748B" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search keyword, room (e.g. Lab 3), or date..."
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <Pressable onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={18} color="#94A3B8" />
            </Pressable>
          )}
        </View>

        <Pressable
          style={styles.filterToggleBtn}
          onPress={() => setShowFilters(!showFilters)}
        >
          <Ionicons name="options-outline" size={20} color="#1E40AF" />
        </Pressable>
      </View>

      {/* Collapsible Filter Chips (Campus, Type, Accessories/Category) */}
      {showFilters && (
        <View style={styles.filtersContainer}>
          {/* Campus & Type Row */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.chipScroll}
          >
            {CAMPUSES.map((c) => (
              <Pressable
                key={c}
                style={[styles.chip, selectedCampus === c && styles.chipActive]}
                onPress={() => setSelectedCampus(c)}
              >
                <Text
                  style={[
                    styles.chipText,
                    selectedCampus === c && styles.chipTextActive,
                  ]}
                >
                  {c}
                </Text>
              </Pressable>
            ))}

            <View style={styles.divider} />

            {TYPES.map((t) => (
              <Pressable
                key={t}
                style={[styles.chip, selectedType === t && styles.chipActive]}
                onPress={() => setSelectedType(t)}
              >
                <Text
                  style={[
                    styles.chipText,
                    selectedType === t && styles.chipTextActive,
                  ]}
                >
                  {t}
                </Text>
              </Pressable>
            ))}
          </ScrollView>

          {/* Accessories / Categories Row */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.chipScroll}
          >
            {CATEGORIES.map((cat) => (
              <Pressable
                key={cat}
                style={[
                  styles.chip,
                  selectedCategory === cat && styles.chipCategoryActive,
                ]}
                onPress={() => setSelectedCategory(cat)}
              >
                <Text
                  style={[
                    styles.chipText,
                    selectedCategory === cat && styles.chipTextActive,
                  ]}
                >
                  {cat}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>
      )}

      {/* Posts Feed */}
      <FlatList
        data={filteredPosts}
        keyExtractor={(item) => item.id}
        renderItem={renderPostItem}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={styles.emptyText}>No matching items found.</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F1F5F9',
    paddingTop: 42,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 10,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  logoText: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1E40AF',
  },
  subLogoText: {
    fontSize: 11,
    color: '#64748B',
  },
  profilePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 6,
  },
  pillUsername: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1E3A8A',
  },
  pillDept: {
    fontSize: 10,
    color: '#475569',
  },
  searchSection: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingTop: 10,
    gap: 8,
  },
  searchBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    paddingHorizontal: 10,
    height: 42,
    borderWidth: 1,
    borderColor: '#CBD5E1',
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 13,
  },
  filterToggleBtn: {
    width: 42,
    height: 42,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#CBD5E1',
  },
  filtersContainer: {
    paddingTop: 8,
    paddingLeft: 16,
  },
  chipScroll: {
    marginBottom: 8,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    marginRight: 6,
  },
  chipActive: {
    backgroundColor: '#1E40AF',
    borderColor: '#1E40AF',
  },
  chipCategoryActive: {
    backgroundColor: '#0F766E',
    borderColor: '#0F766E',
  },
  chipText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#334155',
  },
  chipTextActive: {
    color: '#FFFFFF',
  },
  divider: {
    width: 1,
    backgroundColor: '#CBD5E1',
    marginHorizontal: 6,
  },
  listContent: {
    padding: 16,
    paddingBottom: 30,
  },
  postCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    marginBottom: 14,
    overflow: 'hidden',
    elevation: 2,
  },
  postHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  avatarCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#DBEAFE',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarLetter: {
    fontWeight: '800',
    color: '#1E40AF',
  },
  username: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0F172A',
  },
  metaText: {
    fontSize: 11,
    color: '#64748B',
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  resolvedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
    gap: 3,
  },
  resolvedText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#15803D',
  },
  typeBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  typeBadgeText: {
    fontSize: 11,
    fontWeight: '800',
  },
  postImage: {
    width: '100%',
    height: 190,
    backgroundColor: '#E2E8F0',
  },
  postBody: {
    padding: 12,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  postTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
    flex: 1,
  },
  categoryTag: {
    fontSize: 11,
    fontWeight: '700',
    color: '#0F766E',
    backgroundColor: '#CCFBF1',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  locationText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 6,
  },
  description: {
    fontSize: 13,
    color: '#475569',
    lineHeight: 18,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1E40AF',
    paddingVertical: 11,
    gap: 6,
  },
  actionBtnDisabled: {
    backgroundColor: '#E2E8F0',
  },
  actionBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 13,
  },
  emptyBox: {
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    color: '#64748B',
    fontSize: 14,
  },
});