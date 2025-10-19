import { StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { Ionicons } from '@expo/vector-icons';

// Mock data
const mockLibraryItems = [
  {
    id: '1',
    title: 'The Great Adventure',
    author: 'Jane Smith',
    progress: 65,
    coverUrl: 'https://picsum.photos/200/300?random=1',
    type: 'novel',
  },
  {
    id: '2',
    title: 'Mystery of the Lost City',
    author: 'John Doe',
    progress: 30,
    coverUrl: 'https://picsum.photos/200/300?random=2',
    type: 'audionovel',
  },
  {
    id: '3',
    title: 'Romance in Paris',
    author: 'Emily Brown',
    progress: 90,
    coverUrl: 'https://picsum.photos/200/300?random=3',
    type: 'novel',
  },
];

export default function HomeScreen() {
  return (
    <ThemedView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        {/* Header */}
        <ThemedView style={styles.header}>
          <ThemedText type="title">My Library</ThemedText>
          <ThemedText style={styles.subtitle}>Continue your reading journey</ThemedText>
        </ThemedView>

        {/* Filter Tabs */}
        <ThemedView style={styles.tabs}>
          <TouchableOpacity style={[styles.tab, styles.tabActive]}>
            <ThemedText style={styles.tabTextActive}>All</ThemedText>
          </TouchableOpacity>
          <TouchableOpacity style={styles.tab}>
            <ThemedText style={styles.tabText}>Reading</ThemedText>
          </TouchableOpacity>
          <TouchableOpacity style={styles.tab}>
            <ThemedText style={styles.tabText}>Listening</ThemedText>
          </TouchableOpacity>
          <TouchableOpacity style={styles.tab}>
            <ThemedText style={styles.tabText}>Completed</ThemedText>
          </TouchableOpacity>
        </ThemedView>

        {/* Library Items */}
        <ThemedView style={styles.library}>
          {mockLibraryItems.map((item) => (
            <TouchableOpacity key={item.id} style={styles.card}>
              <ThemedView style={styles.coverContainer}>
                <Image 
                  source={{ uri: item.coverUrl }} 
                  style={styles.cover}
                />
                <ThemedView style={styles.typeBadge}>
                  <Ionicons 
                    name={item.type === 'novel' ? 'book' : 'headset'} 
                    size={12} 
                    color="#fff" 
                  />
                </ThemedView>
              </ThemedView>
              <ThemedView style={styles.cardContent}>
                <ThemedText style={styles.cardTitle} numberOfLines={2}>
                  {item.title}
                </ThemedText>
                <ThemedText style={styles.cardAuthor} numberOfLines={1}>
                  {item.author}
                </ThemedText>
                <ThemedView style={styles.progressContainer}>
                  <ThemedView style={styles.progressBar}>
                    <ThemedView 
                      style={[styles.progressFill, { width: `${item.progress}%` }]} 
                    />
                  </ThemedView>
                  <ThemedText style={styles.progressText}>{item.progress}%</ThemedText>
                </ThemedView>
              </ThemedView>
            </TouchableOpacity>
          ))}
        </ThemedView>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  tabs: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 8,
    marginBottom: 20,
  },
  tab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
  },
  tabActive: {
    backgroundColor: '#007AFF',
  },
  tabText: {
    fontSize: 14,
    color: '#666',
  },
  tabTextActive: {
    fontSize: 14,
    color: '#fff',
    fontWeight: '600',
  },
  library: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  card: {
    flexDirection: 'row',
    marginBottom: 16,
    padding: 12,
    borderRadius: 12,
    backgroundColor: '#f9f9f9',
  },
  coverContainer: {
    position: 'relative',
  },
  cover: {
    width: 80,
    height: 120,
    borderRadius: 8,
  },
  typeBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderRadius: 12,
    padding: 4,
  },
  cardContent: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'space-between',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  cardAuthor: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  progressBar: {
    flex: 1,
    height: 6,
    backgroundColor: '#e0e0e0',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#007AFF',
    borderRadius: 3,
  },
  progressText: {
    fontSize: 12,
    color: '#666',
    minWidth: 35,
  },
});

