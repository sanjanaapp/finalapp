import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ProfileScreen() {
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
      <Text style={styles.title}>My Profile</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Full Name</Text>
        <Text style={styles.value}>{student.name}</Text>

        <Text style={styles.label}>Roll Number</Text>
        <Text style={styles.value}>{student.roll}</Text>

        <Text style={styles.label}>Branch</Text>
        <Text style={styles.value}>{student.branch}</Text>

        <Text style={styles.label}>Year</Text>
        <Text style={styles.value}>{student.year}</Text>

        <Text style={styles.label}>Semester</Text>
        <Text style={styles.value}>{student.sem}</Text>

        <Text style={styles.label}>DOB</Text>
        <Text style={styles.value}>{student.dob}</Text>

        <Text style={styles.label}>Mobile</Text>
        <Text style={styles.value}>{student.mobile}</Text>

        <Text style={styles.label}>Email</Text>
        <Text style={styles.value}>{student.email}</Text>

        <Text style={styles.label}>Category</Text>
        <Text style={styles.value}>{student.category}</Text>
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
  title: { fontSize: 24, fontWeight: '700', color: '#1a3a6e', marginBottom: 14 },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 18 },
  label: { fontSize: 12, color: '#777', marginTop: 10 },
  value: { fontSize: 16, color: '#222', fontWeight: '600', marginTop: 2 },
  button: {
    backgroundColor: '#1a3a6e',
    padding: 14,
    borderRadius: 12,
    marginTop: 16
  },
  buttonText: { color: '#fff', textAlign: 'center', fontWeight: '600' }
});