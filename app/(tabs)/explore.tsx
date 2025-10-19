import { StyleSheet, ScrollView, TextInput, TouchableOpacity, Image, FlatList } from 'react-native';
import { useState } from 'react';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { Ionicons } from '@expo/vector-icons';

// Mock data
const mockNovels = [
  {
    id: '1',
    title: 'The Enchanted Forest',
    author: 'Sarah Williams',
    rating: 4.5,
    genre: 'Fantasy',
    coverUrl: 'https://picsum.photos/200/300?random=10',
    type: 'novel',
  },
  {
    id: '2',
    title: 'Dark Horizons',
    author: 'Michael Chen',
    rating: 4.8,
    genre: 'Sci-Fi',
    coverUrl: 'https://picsum.photos/200/300?random=11',
    type: 'audionovel',
  },
  {
    id: '3',
    title: 'Love in Bloom',
    author: 'Emma Johnson',
    rating: 4.2,
    genre: 'Romance',
    coverUrl: 'https://picsum.photos/200/300?random=12',
    type: 'novel',
  },
  {
    id: '4',
    title: 'The Last Kingdom',
    author: 'Robert Taylor',
    rating: 4.7,
    genre: 'Historical',
    coverUrl: 'https://picsum.photos/200/300?random=13',
    type: 'audionovel',
  },
  {
    id: '5',
    title: 'Mystery Manor',
    author: 'Lisa Anderson',
    rating: 4.4,
    genre: 'Mystery',
    coverUrl: 'https://picsum.photos/200/300?random=14',
    type: 'novel',
  },
  {
    id: '6',
    title: 'Space Odyssey 2050',
    author: 'James Wilson',
    rating: 4.9,
    genre: 'Sci-Fi',
    coverUrl: 'https://picsum.photos/200/300?random=15',
    type: 'audionovel',
  },
];

const genres = ['All', 'Fantasy', 'Sci-Fi', 'Romance', 'Mystery', 'Historical'];

export default function TabTwoScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('All');

  return (
    <ThemedView style={styles.container}>
      {/* Header */}
      <ThemedView style={styles.header}>
        <ThemedText type="title">Browse</ThemedText>
        <ThemedText style={styles.subtitle}>Discover new stories</ThemedText>
      </ThemedView>

      {/* Search Bar */}
      <ThemedView style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#999" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search novels, authors..."
          placeholderTextColor="#999"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </ThemedView>

      {/* Genre Filter */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.genreScroll}
        contentContainerStyle={styles.genreContainer}
      >
        {genres.map((genre) => (
          <TouchableOpacity
            key={genre}
            style={[styles.genreChip, selectedGenre === genre && styles.genreChipActive]}
            onPress={() => setSelectedGenre(genre)}
          >
            <ThemedText style={[styles.genreText, selectedGenre === genre && styles.genreTextActive]}>
              {genre}
            </ThemedText>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Novels Grid */}
      <FlatList
        data={mockNovels}
        numColumns={2}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.grid}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.novelCard}>
            <ThemedView style={styles.novelCoverContainer}>
              <Image source={{ uri: item.coverUrl }} style={styles.novelCover} />
              <ThemedView style={styles.novelTypeBadge}>
                <Ionicons 
                  name={item.type === 'novel' ? 'book' : 'headset'} 
                  size={10} 
                  color="#fff" 
                />
              </ThemedView>
            </ThemedView>
            <ThemedText style={styles.novelTitle} numberOfLines={2}>
              {item.title}
            </ThemedText>
            <ThemedText style={styles.novelAuthor} numberOfLines={1}>
              {item.author}
            </ThemedText>
            <ThemedView style={styles.novelFooter}>
              <ThemedView style={styles.rating}>
                <Ionicons name="star" size={12} color="#FFD700" />
                <ThemedText style={styles.ratingText}>{item.rating}</ThemedText>
              </ThemedView>
              <ThemedText style={styles.genreLabel}>{item.genre}</ThemedText>
            </ThemedView>
          </TouchableOpacity>
        )}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 16,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#000',
  },
  genreScroll: {
    maxHeight: 50,
  },
  genreContainer: {
    paddingHorizontal: 20,
    paddingBottom: 16,
    gap: 8,
  },
  genreChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    marginRight: 8,
  },
  genreChipActive: {
    backgroundColor: '#007AFF',
  },
  genreText: {
    fontSize: 14,
    color: '#666',
  },
  genreTextActive: {
    color: '#fff',
    fontWeight: '600',
  },
  grid: {
    paddingHorizontal: 12,
    paddingBottom: 20,
  },
  novelCard: {
    flex: 1,
    margin: 8,
    maxWidth: '46%',
  },
  novelCoverContainer: {
    position: 'relative',
    marginBottom: 8,
  },
  novelCover: {
    width: '100%',
    aspectRatio: 2 / 3,
    borderRadius: 8,
  },
  novelTypeBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderRadius: 10,
    padding: 4,
  },
  novelTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  novelAuthor: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  novelFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: {
    fontSize: 12,
    color: '#666',
  },
  genreLabel: {
    fontSize: 10,
    color: '#007AFF',
    fontWeight: '500',
  },
});

