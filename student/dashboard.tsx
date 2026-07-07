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

export default function DashboardScreen() {
  let [student, setStudent] = useState<any>(null);

  useEffect(() => {
    loadStudent();
  }, []);

  let loadStudent = async () => {
    let stored = await AsyncStorage.getItem('student');
    if (!stored) {
      router.replace('/');
      return;
    }
    setStudent(JSON.parse(stored));
  };

  let logout = async () => {
    await AsyncStorage.removeItem('student');
    router.replace('/');
  };

  if (!student) return null;

  let attendanceEntries = Object.entries(student.attendance || {});
  let marksEntries = Object.entries(student.marks || {});

  let totalHeld = attendanceEntries.reduce((sum: number, [, val]: any) => sum + val.held, 0);
  let totalAttended = attendanceEntries.reduce((sum: number, [, val]: any) => sum + val.attended, 0);
  let overallAttendance = totalHeld ? Math.round((totalAttended / totalHeld) * 100) : 0;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.headerCard}>
        <Text style={styles.headerSmall}>Welcome back</Text>
        <Text style={styles.headerName}>{student.name}</Text>
        <Text style={styles.headerMeta}>
          {student.roll} • {student.branch} • {student.year}
        </Text>

        <TouchableOpacity style={styles.logoutButton} onPress={logout}>
          <Text style={styles.logoutButtonText}>Logout</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Dashboard</Text>

      <View style={styles.statsGrid}>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Attendance</Text>
          <Text style={[styles.statValue, { color: overallAttendance >= 75 ? '#27ae60' : '#e74c3c' }]}>
            {overallAttendance}%
          </Text>
          <Text style={styles.statSub}>Overall</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statLabel}>CGPA</Text>
          <Text style={styles.statValue}>{student.cgpa}</Text>
          <Text style={styles.statSub}>Current</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Semester</Text>
          <Text style={styles.statValueSmall}>{student.sem}</Text>
          <Text style={styles.statSub}>{student.year}</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Fees</Text>
          <Text
            style={[
              styles.statValueSmall,
              { color: student.feeStatus === 'Paid' ? '#27ae60' : '#e74c3c' }
            ]}
          >
            {student.feeStatus}
          </Text>
          <Text style={styles.statSub}>Status</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Quick Access</Text>

      <View style={styles.quickGrid}>
        <TouchableOpacity style={styles.quickCard} onPress={() => router.push('/student/profile')}>
          <Text style={styles.quickIcon}>👤</Text>
          <Text style={styles.quickTitle}>Profile</Text>
          <Text style={styles.quickSub}>Student details</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.quickCard} onPress={() => router.push('/student/attendance')}>
          <Text style={styles.quickIcon}>📋</Text>
          <Text style={styles.quickTitle}>Attendance</Text>
          <Text style={styles.quickSub}>Subject wise</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.quickCard} onPress={() => router.push('/student/marks')}>
          <Text style={styles.quickIcon}>📊</Text>
          <Text style={styles.quickTitle}>Marks</Text>
          <Text style={styles.quickSub}>Internal marks</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.quickCard} onPress={() => router.push('/student/placements')}>
          <Text style={styles.quickIcon}>💼</Text>
          <Text style={styles.quickTitle}>Placements</Text>
          <Text style={styles.quickSub}>Jobs and internships</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.quickCard} onPress={() => router.push('/student/fees')}>
          <Text style={styles.quickIcon}>💰</Text>
          <Text style={styles.quickTitle}>Fees</Text>
          <Text style={styles.quickSub}>Payment details</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.quickCard} onPress={() => router.push('/student/timetable')}>
          <Text style={styles.quickIcon}>📅</Text>
          <Text style={styles.quickTitle}>Timetable</Text>
          <Text style={styles.quickSub}>Weekly schedule</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.sectionCard}>
        <Text style={styles.cardTitle}>Attendance Preview</Text>

        {attendanceEntries.slice(0, 3).map(([subject, value]: any) => {
          let pct = Math.round((value.attended / value.held) * 100);

          return (
            <View key={subject} style={styles.rowBlock}>
              <View style={styles.rowTop}>
                <Text style={styles.rowSubject}>{subject}</Text>
                <Text style={styles.rowCount}>{value.attended}/{value.held}</Text>
              </View>

              <View style={styles.progressWrap}>
                <View
                  style={[
                    styles.progressFill,
                    {
                      width: `${pct}%`,
                      backgroundColor: pct >= 75 ? '#27ae60' : '#e74c3c'
                    }
                  ]}
                />
              </View>

              <Text
                style={[
                  styles.percentText,
                  { color: pct >= 75 ? '#27ae60' : '#e74c3c' }
                ]}
              >
                {pct}%
              </Text>
            </View>
          );
        })}
      </View>

      <View style={styles.sectionCard}>
        <Text style={styles.cardTitle}>Marks Preview</Text>

        {marksEntries.slice(0, 3).map(([subject, value]: any) => {
          let avg = ((value.mid1 + value.mid2) / 2).toFixed(1);

          return (
            <View key={subject} style={styles.markCard}>
              <Text style={styles.rowSubject}>{subject}</Text>
              <Text style={styles.markText}>Mid 1: {value.mid1}</Text>
              <Text style={styles.markText}>Mid 2: {value.mid2}</Text>
              <Text style={styles.markAvg}>Average: {avg}</Text>
            </View>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#dde8f8' },
  content: { padding: 18, paddingBottom: 30 },
  headerCard: {
    backgroundColor: '#1a3a6e',
    borderRadius: 18,
    padding: 18,
    marginBottom: 18
  },
  headerSmall: { color: '#dbe6f7', fontSize: 12 },
  headerName: { color: '#fff', fontSize: 24, fontWeight: '700', marginTop: 4 },
  headerMeta: { color: '#dbe6f7', marginTop: 6, fontSize: 13 },
  logoutButton: {
    alignSelf: 'flex-start',
    marginTop: 14,
    backgroundColor: '#fff',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10
  },
  logoutButtonText: { color: '#1a3a6e', fontWeight: '600' },
  sectionTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: '#1a3a6e',
    marginBottom: 12
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 18
  },
  statCard: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12
  },
  statLabel: { fontSize: 11, color: '#777', textTransform: 'uppercase', marginBottom: 6 },
  statValue: { fontSize: 26, fontWeight: '700', color: '#111' },
  statValueSmall: { fontSize: 20, fontWeight: '700', color: '#111' },
  statSub: { marginTop: 4, fontSize: 12, color: '#777' },
  quickGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 18
  },
  quickCard: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12
  },
  quickIcon: { fontSize: 24, marginBottom: 8 },
  quickTitle: { fontSize: 16, fontWeight: '700', color: '#1a3a6e' },
  quickSub: { fontSize: 12, color: '#666', marginTop: 4 },
  sectionCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1a3a6e',
    marginBottom: 12
  },
  rowBlock: { marginBottom: 14 },
  rowTop: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  rowSubject: {
    fontSize: 14,
    fontWeight: '600',
    color: '#222',
    flex: 1,
    marginRight: 8
  },
  rowCount: { fontSize: 12, color: '#666' },
  progressWrap: {
    width: '100%',
    height: 8,
    backgroundColor: '#e6e6e6',
    borderRadius: 10,
    overflow: 'hidden'
  },
  progressFill: { height: '100%', borderRadius: 10 },
  percentText: { marginTop: 6, fontSize: 13, fontWeight: '700' },
  markCard: {
    backgroundColor: '#f8fbff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12
  },
  markText: { fontSize: 13, color: '#555', marginTop: 4 },
  markAvg: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1a3a6e',
    marginTop: 8
  }
});