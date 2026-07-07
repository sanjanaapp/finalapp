import AsyncStorage from '@react-native-async-storage/async-storage';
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

export default function ParentLoginScreen() {
  const [roll, setRoll] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!roll || !password) {
      Alert.alert('Error', 'Please enter student roll number and password');
      return;
    }

    try {
      setLoading(true);

      const res = await API.post('/api/student/login', {
        roll: roll.toUpperCase(),
        password
      });

      if (res.data.success) {
        await AsyncStorage.setItem('parentStudent', JSON.stringify(res.data.student));
        router.push({
  pathname: '/parent/dashboard'
} as never);
      } else {
        Alert.alert('Login failed', res.data.message || 'Invalid credentials');
      }
    } catch (error: any) {
      Alert.alert(
        'Server error',
        error?.response?.data?.message || error?.message || 'Could not connect to backend'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Parent Login</Text>
        <Text style={styles.subtitle}>Use student credentials</Text>

        <TextInput
          style={styles.input}
          placeholder="Student Roll Number"
          value={roll}
          onChangeText={setRoll}
          autoCapitalize="characters"
        />

        <TextInput
          style={styles.input}
          placeholder="Student Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <TouchableOpacity style={styles.button} onPress={handleLogin} disabled={loading}>
          <Text style={styles.buttonText}>{loading ? 'Please wait...' : 'Login'}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backButtonText}>Back</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#eef3fb', justifyContent: 'center', padding: 20 },
  card: { backgroundColor: '#fff', borderRadius: 18, padding: 24, elevation: 4 },
  title: { fontSize: 28, fontWeight: '700', color: '#1a3a6e', textAlign: 'center', marginBottom: 8 },
  subtitle: { fontSize: 16, color: '#666', textAlign: 'center', marginBottom: 20 },
  input: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#d9e1ef', borderRadius: 12, padding: 14, marginBottom: 12 },
  button: { backgroundColor: '#1a3a6e', padding: 14, borderRadius: 12, marginTop: 4 },
  buttonText: { color: '#fff', textAlign: 'center', fontWeight: '600' },
  backButton: { backgroundColor: '#666', padding: 14, borderRadius: 12, marginTop: 10 },
  backButtonText: { color: '#fff', textAlign: 'center', fontWeight: '600' }
});