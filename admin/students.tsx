import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import API from '../services/api';

export default function AdminStudentsScreen() {
  const [students, setStudents] = useState<any[]>([]);

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    try {
      const res = await API.get('/api/admin/students');
      if (res.data.success) {
        setStudents(res.data.data || []);
      }
    } catch {
      Alert.alert('Error', 'Could not load students');
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Students</Text>

      {students.map((student) => (
        <View key={student.roll} style={styles.card}>
          <Text style={styles.name}>{student.name}</Text>
          <Text style={styles.meta}>{student.roll}</Text>
          <Text style={styles.meta}>{student.branch} • {student.year}</Text>
        </View>
      ))}

      <TouchableOpacity style={styles.button} onPress={() => router.back()}>
        <Text style={styles.buttonText}>Back</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#dde8f8' },
  content: { padding: 18 },
  title: { fontSize: 24, fontWeight: '700', color: '#1a1a2e', marginBottom: 14 },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 16, marginBottom: 12 },
  name: { fontSize: 16, fontWeight: '700', color: '#1a1a2e' },
  meta: { color: '#555', marginTop: 4 },
  button: { backgroundColor: '#1a1a2e', padding: 14, borderRadius: 12, marginTop: 10 },
  buttonText: { color: '#fff', textAlign: 'center', fontWeight: '600' }
});