import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function MarksScreen() {
  let [student, setStudent] = useState<any>(null);

  useEffect(() => {
    loadStudent();
  }, []);

  let loadStudent = async () => {
    let stored = await AsyncStorage.getItem('student');
    if (stored) setStudent(JSON.parse(stored));
  };

  if (!student) return null;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Internal Marks</Text>

      {Object.entries(student.marks || {}).map(([subject, val]: any) => {
        let avg = ((val.mid1 + val.mid2) / 2).toFixed(1);

        return (
          <View key={subject} style={styles.card}>
            <Text style={styles.subject}>{subject}</Text>
            <Text style={styles.meta}>Mid 1: {val.mid1}/30</Text>
            <Text style={styles.meta}>Mid 2: {val.mid2}/30</Text>
            <Text style={styles.avg}>Average: {avg}</Text>
          </View>
        );
      })}

      <TouchableOpacity style={styles.button} onPress={() => router.back()}>
        <Text style={styles.buttonText}>Back</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#dde8f8' },
  content: { padding: 18 },
  title: { fontSize: 24, fontWeight: '700', color: '#1a3a6e', marginBottom: 14 },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 16, marginBottom: 12 },
  subject: { fontSize: 16, fontWeight: '700', color: '#1a3a6e', marginBottom: 8 },
  meta: { color: '#555', marginBottom: 4 },
  avg: { color: '#1a3a6e', fontWeight: '700', marginTop: 8, fontSize: 16 },
  button: { backgroundColor: '#1a3a6e', padding: 14, borderRadius: 12, marginTop: 10 },
  buttonText: { color: '#fff', textAlign: 'center', fontWeight: '600' }
});