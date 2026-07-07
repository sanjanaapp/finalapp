import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  Alert,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import API from '../services/api';
export default function PlacementsScreen() {
  let [student, setStudent] = useState<any>(null);
  let [items, setItems] = useState<any[]>([]);
  let [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  let loadData = async () => {
    try {
      let stored = await AsyncStorage.getItem('student');
      if (!stored) return;

      let parsed = JSON.parse(stored);
      setStudent(parsed);

      let endpoint = parsed.year === 'IV Year' ? '/api/jobs' : '/api/internships';
      let res = await API.get(`${endpoint}?branch=${parsed.branch}&page=1`);

      if (res.data.success) {
        setItems(res.data.data || []);
      }
    } catch (error) {
      Alert.alert('Error', 'Could not load placements');
    } finally {
      setLoading(false);
    }
  };

  let openLink = async (url: string) => {
    if (!url || url === '#') {
      Alert.alert('No link', 'This listing does not have a valid apply link');
      return;
    }
    await Linking.openURL(url);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>
        {student?.year === 'IV Year' ? 'Jobs' : 'Internships'}
      </Text>

      {loading ? <Text style={styles.loading}>Loading...</Text> : null}

      {items.map((item) => (
        <View key={item.id} style={styles.card}>
          <Text style={styles.company}>{item.company}</Text>
          <Text style={styles.role}>{item.title}</Text>
          <Text style={styles.meta}>{item.location}</Text>
          <Text style={styles.meta}>{item.type}</Text>
          <Text style={styles.meta}>Match: {item.match}%</Text>

          <TouchableOpacity style={styles.applyButton} onPress={() => openLink(item.applyLink)}>
            <Text style={styles.applyButtonText}>Apply</Text>
          </TouchableOpacity>
        </View>
      ))}

      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.backButtonText}>Back</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#dde8f8' },
  content: { padding: 18 },
  title: { fontSize: 24, fontWeight: '700', color: '#1a3a6e', marginBottom: 14 },
  loading: { color: '#555', marginBottom: 12 },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 16, marginBottom: 12 },
  company: { fontSize: 12, color: '#666', marginBottom: 4 },
  role: { fontSize: 18, fontWeight: '700', color: '#1a3a6e', marginBottom: 8 },
  meta: { fontSize: 13, color: '#555', marginBottom: 4 },
  applyButton: {
    backgroundColor: '#1a3a6e',
    padding: 12,
    borderRadius: 10,
    marginTop: 12
  },
  applyButtonText: { color: '#fff', textAlign: 'center', fontWeight: '600' },
  backButton: { backgroundColor: '#666', padding: 14, borderRadius: 12, marginTop: 10 },
  backButtonText: { color: '#fff', textAlign: 'center', fontWeight: '600' }
});