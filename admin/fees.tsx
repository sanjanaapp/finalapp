import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import API from '../services/api';

export default function AdminFeesScreen() {
  const [roll, setRoll] = useState('');
  const [feeStatus, setFeeStatus] = useState('');
  const [feePaid, setFeePaid] = useState('');
  const [feeAmount, setFeeAmount] = useState('');

  const updateFee = async () => {
    if (!roll || !feeStatus || !feePaid || !feeAmount) {
      Alert.alert('Error', 'Fill all fields');
      return;
    }

    try {
      const res = await API.put(`/api/admin/fee/${roll.toUpperCase()}`, {
        feeStatus,
        feePaid: Number(feePaid),
        feeAmount: Number(feeAmount)
      });

      if (res.data.success) {
        Alert.alert('Success', 'Fee updated');
        setRoll('');
        setFeeStatus('');
        setFeePaid('');
        setFeeAmount('');
      } else {
        Alert.alert('Error', res.data.message || 'Could not update fee');
      }
    } catch (error: any) {
      Alert.alert('Error', error?.response?.data?.message || error?.message || 'Server error');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Admin Fees</Text>

      <TextInput style={styles.input} placeholder="Roll Number" value={roll} onChangeText={setRoll} autoCapitalize="characters" />
      <TextInput style={styles.input} placeholder="Fee Status (Paid/Pending)" value={feeStatus} onChangeText={setFeeStatus} />
      <TextInput style={styles.input} placeholder="Fee Paid" value={feePaid} onChangeText={setFeePaid} keyboardType="numeric" />
      <TextInput style={styles.input} placeholder="Total Fee Amount" value={feeAmount} onChangeText={setFeeAmount} keyboardType="numeric" />

      <TouchableOpacity style={styles.button} onPress={updateFee}>
        <Text style={styles.buttonText}>Update Fee</Text>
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