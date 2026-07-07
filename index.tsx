import { router } from 'expo-router';
import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.logoCircle}>
          <Text style={styles.logoText}>U</Text>
        </View>

        <Text style={styles.title}>UCEOU Portal</Text>
        <Text style={styles.subtitle}>Select Login Type</Text>

        <TouchableOpacity
          style={styles.roleCard}
          onPress={() => router.replace('/student/login' as never)}
        >
          <Text style={styles.roleIcon}>🎓</Text>
          <View style={styles.roleTextWrap}>
            <Text style={styles.roleTitle}>Student Login</Text>
            <Text style={styles.roleSub}>
              Access marks, attendance, fees, and placements
            </Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.roleCard}
          onPress={() => router.replace('/parent/login' as never)}
        >
          <Text style={styles.roleIcon}>👨‍👩‍👧</Text>
          <View style={styles.roleTextWrap}>
            <Text style={styles.roleTitle}>Parent Login</Text>
            <Text style={styles.roleSub}>
              Monitor student attendance, marks, and fee status
            </Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.roleCard}
          onPress={() => router.replace('/admin/login' as never)}
        >
          <Text style={styles.roleIcon}>🔐</Text>
          <View style={styles.roleTextWrap}>
            <Text style={styles.roleTitle}>Admin Login</Text>
            <Text style={styles.roleSub}>
              Manage students, marks, attendance, and fees
            </Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eef3fb',
    justifyContent: 'center',
    padding: 20
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 24,
    elevation: 4
  },
  logoCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#f5a623',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 16
  },
  logoText: {
    fontSize: 30,
    fontWeight: '700',
    color: '#1a3a6e'
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1a3a6e',
    textAlign: 'center',
    marginBottom: 6
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 22
  },
  roleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8fbff',
    borderWidth: 1,
    borderColor: '#d9e1ef',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12
  },
  roleIcon: {
    fontSize: 28,
    marginRight: 14
  },
  roleTextWrap: {
    flex: 1
  },
  roleTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1a3a6e',
    marginBottom: 4
  },
  roleSub: {
    fontSize: 12,
    color: '#666'
  }
});