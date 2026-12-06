import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  Image,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../../context/AppContext';

const CATEGORIES = ['Watch', 'Wallet', 'Keys', 'Electronics', 'ID Card', 'Books', 'Other'];
const CAMPUSES = ['Old Campus', 'New Campus'];

export default function UploadScreen() {
  const router = useRouter();
  const { currentUser, addPost } = useApp();

  const [postType, setPostType] = useState('Found'); // 'Found' | 'Lost'
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Watch');
  const [campus, setCampus] = useState(
    currentUser?.campus === 'New Campus' ? 'New Campus' : 'Old Campus'
  );
  const [location, setLocation] = useState(''); // Where lost / Where found
  const [dateTime, setDateTime] = useState('2026-12-06 09:45 AM'); // When lost / When found
  const [description, setDescription] = useState('');
  const [imageUri, setImageUri] = useState(null);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 0.7,
    });

    if (!result.canceled && result.assets?.length > 0) {
      setImageUri(result.assets[0].uri);
    }
  };

  const handleSubmit = () => {
    if (!title.trim() || !location.trim() || !dateTime.trim()) {
      Alert.alert(
        'Missing Details',
        `Please enter item title, where ${postType.toLowerCase()}, and when ${postType.toLowerCase()}.`
      );
      return;
    }

    // Rule: Found item mein image MUST hai, Lost mein optional
    if (postType === 'Found' && !imageUri) {
      Alert.alert(
        'Image Required',
        'For Found items, uploading a clear photo is mandatory so the owner can verify it.'
      );
      return;
    }

    addPost({
      type: postType,
      title: title.trim(),
      category,
      campus,
      location: location.trim(),
      dateTime: dateTime.trim(),
      description: description.trim() || 'No additional description provided.',
      image: imageUri,
      authorUsername: currentUser?.username || 'anonymous',
      authorEmail: currentUser?.email || '',
    });

    // Reset form
    setTitle('');
    setLocation('');
    setDescription('');
    setImageUri(null);

    Alert.alert('Posted!', `Your ${postType} report is now live on the feed.`);
    router.push('/(tabs)');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Report Lost or Found Item</Text>
      <Text style={styles.subHeading}>
        Posting publicly as @{currentUser?.username}
      </Text>

      {/* Lost vs Found Toggle */}
      <View style={styles.toggleRow}>
        <Pressable
          style={[
            styles.toggleBtn,
            postType === 'Found' && styles.toggleFoundActive,
          ]}
          onPress={() => setPostType('Found')}
        >
          <Text
            style={[
              styles.toggleText,
              postType === 'Found' && styles.toggleTextActive,
            ]}
          >
            I Found Something
          </Text>
        </Pressable>

        <Pressable
          style={[
            styles.toggleBtn,
            postType === 'Lost' && styles.toggleLostActive,
          ]}
          onPress={() => setPostType('Lost')}
        >
          <Text
            style={[
              styles.toggleText,
              postType === 'Lost' && styles.toggleTextActive,
            ]}
          >
            I Lost Something
          </Text>
        </Pressable>
      </View>

      {/* Image Upload Section */}
      <View style={styles.card}>
        <Text style={styles.label}>
          Item Photo ({postType === 'Found' ? 'Required *' : 'Optional'})
        </Text>

        {imageUri ? (
          <View style={styles.previewWrapper}>
            <Image source={{ uri: imageUri }} style={styles.previewImage} />
            <Pressable
              style={styles.removeImgBtn}
              onPress={() => setImageUri(null)}
            >
              <Text style={styles.removeImgText}>Remove Photo</Text>
            </Pressable>
          </View>
        ) : (
          <View style={styles.uploadBox}>
            <Pressable style={styles.pickBtn} onPress={pickImage}>
              <Ionicons name="image-outline" size={22} color="#1E40AF" />
              <Text style={styles.pickBtnText}>Choose from Gallery</Text>
            </Pressable>

            {/* Quick demo sample image for testing without gallery */}
            <Pressable
              onPress={() =>
                setImageUri(
                  'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=600'
                )
              }
            >
              <Text style={styles.sampleLink}>Or use demo item photo</Text>
            </Pressable>
          </View>
        )}

        <Text style={styles.label}>Item Name / Title *</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. Black Earbuds Case, Blue Water Bottle"
          value={title}
          onChangeText={setTitle}
        />

        <Text style={styles.label}>Select Accessory / Category</Text>
        <View style={styles.chipWrap}>
          {CATEGORIES.map((cat) => (
            <Pressable
              key={cat}
              style={[styles.chip, category === cat && styles.chipActive]}
              onPress={() => setCategory(cat)}
            >
              <Text
                style={[
                  styles.chipText,
                  category === cat && styles.chipTextActive,
                ]}
              >
                {cat}
              </Text>
            </Pressable>
          ))}
        </View>

        <Text style={styles.label}>Campus</Text>
        <View style={styles.chipWrap}>
          {CAMPUSES.map((c) => (
            <Pressable
              key={c}
              style={[styles.chip, campus === c && styles.chipActive]}
              onPress={() => setCampus(c)}
            >
              <Text
                style={[styles.chipText, campus === c && styles.chipTextActive]}
              >
                {c}
              </Text>
            </Pressable>
          ))}
        </View>

        <Text style={styles.label}>
          Where {postType === 'Found' ? 'Found' : 'Lost'}? (Classroom / Spot) *
        </Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. Room 04, Library 2nd Floor, Cafe"
          value={location}
          onChangeText={setLocation}
        />

        <Text style={styles.label}>
          When {postType === 'Found' ? 'Found' : 'Lost'}? (Date & Time) *
        </Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. 2026-12-06 11:30 AM"
          value={dateTime}
          onChangeText={setDateTime}
        />

        <Text style={styles.label}>Additional Details</Text>
        <TextInput
          style={[styles.input, { height: 80, textAlignVertical: 'top' }]}
          placeholder="Any specific color, sticker, or hint..."
          multiline
          value={description}
          onChangeText={setDescription}
        />

        <Pressable style={styles.submitBtn} onPress={handleSubmit}>
          <Text style={styles.submitBtnText}>Publish {postType} Post</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    paddingTop: 46,
    paddingBottom: 40,
    backgroundColor: '#F1F5F9',
  },
  heading: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0F172A',
  },
  subHeading: {
    fontSize: 12,
    color: '#64748B',
    marginBottom: 14,
  },
  toggleRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 14,
  },
  toggleBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    alignItems: 'center',
  },
  toggleFoundActive: {
    backgroundColor: '#15803D',
    borderColor: '#15803D',
  },
  toggleLostActive: {
    backgroundColor: '#B91C1C',
    borderColor: '#B91C1C',
  },
  toggleText: {
    fontWeight: '700',
    color: '#334155',
    fontSize: 13,
  },
  toggleTextActive: {
    color: '#FFFFFF',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    elevation: 2,
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
    color: '#334155',
    marginBottom: 6,
  },
  uploadBox: {
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: '#94A3B8',
    borderRadius: 10,
    padding: 18,
    alignItems: 'center',
    marginBottom: 14,
    backgroundColor: '#F8FAFC',
  },
  pickBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#DBEAFE',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
  },
  pickBtnText: {
    color: '#1E40AF',
    fontWeight: '700',
    fontSize: 13,
  },
  sampleLink: {
    marginTop: 10,
    fontSize: 12,
    color: '#64748B',
    textDecorationLine: 'underline',
  },
  previewWrapper: {
    marginBottom: 14,
    alignItems: 'center',
  },
  previewImage: {
    width: '100%',
    height: 180,
    borderRadius: 10,
  },
  removeImgBtn: {
    marginTop: 6,
  },
  removeImgText: {
    color: '#DC2626',
    fontSize: 12,
    fontWeight: '700',
  },
  input: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    padding: 11,
    marginBottom: 14,
    fontSize: 14,
    backgroundColor: '#F8FAFC',
  },
  chipWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 14,
  },
  chip: {
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: '#F1F5F9',
    borderWidth: 1,
    borderColor: '#CBD5E1',
  },
  chipActive: {
    backgroundColor: '#1E40AF',
    borderColor: '#1E40AF',
  },
  chipText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#334155',
  },
  chipTextActive: {
    color: '#FFFFFF',
  },
  submitBtn: {
    backgroundColor: '#1E40AF',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 6,
  },
  submitBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 15,
  },
});