import { StyleSheet, ScrollView, TextInput, TouchableOpacity, Alert } from 'react-native';
import { useState } from 'react';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';

export default function UploadScreen() {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [description, setDescription] = useState('');
  const [genre, setGenre] = useState('');
  const [contentType, setContentType] = useState<'novel' | 'audionovel'>('novel');

  const handleSubmit = () => {
    if (!title || !author || !description) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }
    Alert.alert('Success', 'Novel uploaded successfully!');
    // Reset form
    setTitle('');
    setAuthor('');
    setDescription('');
    setGenre('');
  };

  return (
    <ThemedView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <ThemedText type="title" style={styles.header}>Upload Novel</ThemedText>
        
        <ThemedView style={styles.typeSelector}>
          <TouchableOpacity
            style={[styles.typeButton, contentType === 'novel' && styles.typeButtonActive]}
            onPress={() => setContentType('novel')}>
            <ThemedText style={contentType === 'novel' && styles.typeButtonTextActive}>
              Text Novel
            </ThemedText>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.typeButton, contentType === 'audionovel' && styles.typeButtonActive]}
            onPress={() => setContentType('audionovel')}>
            <ThemedText style={contentType === 'audionovel' && styles.typeButtonTextActive}>
              Audio Novel
            </ThemedText>
          </TouchableOpacity>
        </ThemedView>

        <ThemedView style={styles.form}>
          <ThemedText style={styles.label}>Title *</ThemedText>
          <TextInput
            style={styles.input}
            value={title}
            onChangeText={setTitle}
            placeholder="Enter novel title"
            placeholderTextColor="#999"
          />

          <ThemedText style={styles.label}>Author *</ThemedText>
          <TextInput
            style={styles.input}
            value={author}
            onChangeText={setAuthor}
            placeholder="Enter author name"
            placeholderTextColor="#999"
          />

          <ThemedText style={styles.label}>Description *</ThemedText>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={description}
            onChangeText={setDescription}
            placeholder="Enter novel description"
            placeholderTextColor="#999"
            multiline
            numberOfLines={4}
          />

          <ThemedText style={styles.label}>Genre</ThemedText>
          <TextInput
            style={styles.input}
            value={genre}
            onChangeText={setGenre}
            placeholder="e.g., Fantasy, Romance, Sci-Fi"
            placeholderTextColor="#999"
          />

          <TouchableOpacity style={styles.uploadButton} onPress={handleSubmit}>
            <ThemedText style={styles.uploadButtonText}>Upload {contentType === 'novel' ? 'Novel' : 'Audio Novel'}</ThemedText>
          </TouchableOpacity>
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
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 60,
    marginBottom: 20,
    paddingHorizontal: 20,
  },
  typeSelector: {
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  typeButton: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    alignItems: 'center',
  },
  typeButtonActive: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  typeButtonTextActive: {
    color: '#fff',
    fontWeight: '600',
  },
  form: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 16,
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fff',
    color: '#000',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  uploadButton: {
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 24,
  },
  uploadButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});
