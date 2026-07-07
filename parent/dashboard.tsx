import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

export default function ParentDashboardScreen() {
  const [student, setStudent] = useState<any>(null);

  useEffect(() => {
    loadStudent();
  }, []);

  const loadStudent = async () => {
    const stored = await AsyncStorage.getItem('parentStudent');
    if (!stored) {
      router.replace('/');
      return;
    }
    setStudent(JSON.parse(stored));
  };

  const logout = async () => {
    await AsyncStorage.removeItem('parentStudent');
    router.replace('/');
  };

  if (!student) return null;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.headerCard}>
        <Text style={styles.headerSmall}>Parent View</Text>
        <Text style={styles.headerName}>{student.name}</Text>
        <Text style={styles.headerMeta}>{student.roll} • {student.branch}</Text>

        <TouchableOpacity style={styles.logoutButton} onPress={logout}>
          <Text style={styles.logoutButtonText}>Logout</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.quickGrid}>
        <TouchableOpacity style={styles.quickCard} onPress={() => router.push('/parent/attendance')}>
          <Text style={styles.quickTitle}>Attendance</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.quickCard} onPress={() => router.push('/parent/marks')}>
          <Text style={styles.quickTitle}>Marks</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.quickCard} onPress={() => router.push('/parent/fees')}>
          <Text style={styles.quickTitle}>Fees</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#dde8f8' },
  content: { padding: 18 },
  headerCard: { backgroundColor: '#1a4a2e', borderRadius: 18, padding: 18, marginBottom: 18 },
  headerSmall: { color: '#d8f2df', fontSize: 12 },
  headerName: { color: '#fff', fontSize: 24, fontWeight: '700', marginTop: 4 },
  headerMeta: { color: '#d8f2df', marginTop: 6, fontSize: 13 },
  logoutButton: {
    alignSelf: 'flex-start',
    marginTop: 14,
    backgroundColor: '#fff',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10
  },
  logoutButtonText: { color: '#1a4a2e', fontWeight: '600' },
  quickGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  quickCard: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12
  },
  quickTitle: { fontSize: 16, fontWeight: '700', color: '#1a4a2e' }
});