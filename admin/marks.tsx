import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import API from '../services/api';

export default function AdminMarksScreen() {
  const [roll, setRoll] = useState('');
  const [subject, setSubject] = useState('');
  const [mid1, setMid1] = useState('');
  const [mid2, setMid2] = useState('');

  const updateMarks = async () => {
    if (!roll || !subject || !mid1 || !mid2) {
      Alert.alert('Error', 'Fill all fields');
      return;
    }

    try {
      const res = await API.put(`/api/admin/marks/${roll.toUpperCase()}`, {
        subject,
        mid1: Number(mid1),
        mid2: Number(mid2)
      });

      if (res.data.success) {
        Alert.alert('Success', 'Marks updated');
        setRoll('');
        setSubject('');
        setMid1('');
        setMid2('');
      } else {
        Alert.alert('Error', res.data.message || 'Could not update marks');
      }
    } catch (error: any) {
      Alert.alert('Error', error?.response?.data?.message || error?.message || 'Server error');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Admin Marks</Text>

      <TextInput style={styles.input} placeholder="Roll Number" value={roll} onChangeText={setRoll} autoCapitalize="characters" />
      <TextInput style={styles.input} placeholder="Subject" value={subject} onChangeText={setSubject} />
      <TextInput style={styles.input} placeholder="Mid 1" value={mid1} onChangeText={setMid1} keyboardType="numeric" />
      <TextInput style={styles.input} placeholder="Mid 2" value={mid2} onChangeText={setMid2} keyboardType="numeric" />

      <TouchableOpacity style={styles.button} onPress={updateMarks}>
        <Text style={styles.buttonText}>Update Marks</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.buttonText}>Back</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#dde8f8', padding: 20, justifyContent: 'center' },
  title: { fontSize: 24, fontWeight: '700', color: '#1a1a2e', marginBottom: 16, textAlign: 'center' },
  input: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#d9e1ef', borderRadius: 12, padding: 14, marginBottom: 12 },
  button: { backgroundColor: '#1a1a2e', padding: 14, borderRadius: 12, marginTop: 4 },
  backButton: { backgroundColor: '#666', padding: 14, borderRadius: 12, marginTop: 10 },
  buttonText: { color: '#fff', textAlign: 'center', fontWeight: '600' }
});