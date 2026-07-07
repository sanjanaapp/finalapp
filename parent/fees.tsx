import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ParentFeesScreen() {
  const [student, setStudent] = useState<any>(null);

  useEffect(() => {
    loadStudent();
  }, []);

  const loadStudent = async () => {
    const stored = await AsyncStorage.getItem('parentStudent');
    if (stored) setStudent(JSON.parse(stored));
  };

  if (!student) return null;

  const due = (student.feeAmount || 0) - (student.feePaid || 0);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Fees</Text>

      <View style={styles.card}>
        <Text style={styles.row}>Total Fee: ₹{student.feeAmount}</Text>
        <Text style={styles.row}>Paid: ₹{student.feePaid}</Text>
        <Text style={styles.row}>Balance: ₹{due}</Text>
        <Text style={styles.row}>Status: {student.feeStatus}</Text>
      </View>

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
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 16 },
  row: { fontSize: 16, color: '#444', marginBottom: 8 },
  button: { backgroundColor: '#1a4a2e', padding: 14, borderRadius: 12, marginTop: 16 },
  buttonText: { color: '#fff', textAlign: 'center', fontWeight: '600' }
});