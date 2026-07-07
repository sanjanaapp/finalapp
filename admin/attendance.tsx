import { router } from 'expo-router';
import { useState } from 'react';
import {
    Alert,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import API from '../services/api';

export default function AdminAttendanceScreen() {
  const [roll, setRoll] = useState('');
  const [subject, setSubject] = useState('');
  const [held, setHeld] = useState('');
  const [attended, setAttended] = useState('');

  const updateAttendance = async () => {
    if (!roll || !subject || !held || !attended) {
      Alert.alert('Error', 'Fill all fields');
      return;
    }

    try {
      const res = await API.put(`/api/admin/attendance/${roll.toUpperCase()}`, {
        subject,
        held: Number(held),
        attended: Number(attended)
      });

      if (res.data.success) {
        Alert.alert('Success', 'Attendance updated');
        setRoll('');
        setSubject('');
        setHeld('');
        setAttended('');
      } else {
        Alert.alert('Error', res.data.message || 'Could not update attendance');
      }
    } catch (error: any) {
      Alert.alert(
        'Error',
        error?.response?.data?.message || error?.message || 'Server error'
      );
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Admin Attendance</Text>

      <TextInput
        style={styles.input}
        placeholder="Roll Number"
        value={roll}
        onChangeText={setRoll}
        autoCapitalize="characters"
      />

      <TextInput
        style={styles.input}
        placeholder="Subject"
        value={subject}
        onChangeText={setSubject}
      />

      <TextInput
        style={styles.input}
        placeholder="Classes Held"
        value={held}
        onChangeText={setHeld}
        keyboardType="numeric"
      />

      <TextInput
        style={styles.input}
        placeholder="Classes Attended"
        value={attended}
        onChangeText={setAttended}
        keyboardType="numeric"
      />

      <TouchableOpacity style={styles.button} onPress={updateAttendance}>
        <Text style={styles.buttonText}>Update Attendance</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.buttonText}>Back</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#dde8f8',
    padding: 20,
    justifyContent: 'center'
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1a1a2e',
    marginBottom: 16,
    textAlign: 'center'
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#d9e1ef',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12
  },
  button: {
    backgroundColor: '#1a1a2e',
    padding: 14,
    borderRadius: 12,
    marginTop: 4
  },
  backButton: {
    backgroundColor: '#666',
    padding: 14,
    borderRadius: 12,
    marginTop: 10
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: '600'
  }
});