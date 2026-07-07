import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function FeesScreen() {
  let [student, setStudent] = useState(null);

  useEffect(() => {
    loadStudent();
  }, []);

  let loadStudent = async () => {
    let stored = await AsyncStorage.getItem('student');
    if (stored) setStudent(JSON.parse(stored));
  };

  if (!student) {
    return (
      <View style={styles.center}>
        <Text>Loading...</Text>
      </View>
    );
  }

  let due = (student.feeAmount || 0) - (student.feePaid || 0);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Fee Details</Text>

      <View style={styles.card}>
        <Text style={styles.row}>Total Fee: ₹{student.feeAmount}</Text>
        <Text style={styles.row}>Paid: ₹{student.feePaid}</Text>
        <Text style={styles.row}>Due: ₹{due}</Text>
        <Text style={[styles.status, { color: student.feeStatus === 'Paid' ? '#27ae60' : '#e74c3c' }]}>
          {student.feeStatus}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#eef3fb' },
  content: { padding: 18 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 24, fontWeight: '700', color: '#1a3a6e', marginBottom: 14 },
  card: { backgroundColor: '#fff', borderRadius: 14, padding: 16 },
  row: { fontSize: 16, marginBottom: 8, color: '#444' },
  status: { fontSize: 22, fontWeight: '700', marginTop: 8 }
});
