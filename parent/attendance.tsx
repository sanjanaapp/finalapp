import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ParentAttendanceScreen() {
  const [student, setStudent] = useState<any>(null);

  useEffect(() => {
    loadStudent();
  }, []);

  const loadStudent = async () => {
    const stored = await AsyncStorage.getItem('parentStudent');
    if (stored) setStudent(JSON.parse(stored));
  };

  if (!student) return null;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Attendance</Text>

      {Object.entries(student.attendance || {}).map(([subject, val]: any) => (
        <View key={subject} style={styles.card}>
          <Text style={styles.subject}>{subject}</Text>
          <Text style={styles.meta}>Held: {val.held}</Text>
          <Text style={styles.meta}>Attended: {val.attended}</Text>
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
  title: { fontSize: 24, fontWeight: '700', color: '#1a4a2e', marginBottom: 14 },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 16, marginBottom: 12 },
  subject: { fontSize: 16, fontWeight: '700', color: '#1a4a2e', marginBottom: 8 },
  meta: { color: '#555', marginBottom: 4 },
  button: { backgroundColor: '#1a4a2e', padding: 14, borderRadius: 12, marginTop: 10 },
  buttonText: { color: '#fff', textAlign: 'center', fontWeight: '600' }
});