import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function TimetableScreen() {
  let rows = [
    ['09:00', 'DAA', 'OS', 'DBMS', 'CN', 'SE'],
    ['10:00', 'OS', 'DBMS', 'OS', 'DAA', 'DBMS'],
    ['11:00', 'CN', 'SE', 'DAA', 'DBMS', 'OS'],
    ['12:00', 'Break', 'Break', 'Break', 'Break', 'Break'],
    ['01:00', 'Lab', 'ML', 'Library', 'Project', 'Lab']
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Timetable</Text>

      <View style={styles.table}>
        <View style={styles.headerRow}>
          <Text style={styles.headerCell}>Time</Text>
          <Text style={styles.headerCell}>Mon</Text>
          <Text style={styles.headerCell}>Tue</Text>
          <Text style={styles.headerCell}>Wed</Text>
          <Text style={styles.headerCell}>Thu</Text>
          <Text style={styles.headerCell}>Fri</Text>
        </View>

        {rows.map((row, idx) => (
          <View key={idx} style={styles.row}>
            {row.map((cell, cidx) => (
              <Text key={cidx} style={cidx === 0 ? styles.timeCell : styles.cell}>
                {cell}
              </Text>
            ))}
          </View>
        ))}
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
  table: { backgroundColor: '#fff', borderRadius: 16, padding: 12 },
  headerRow: { flexDirection: 'row', marginBottom: 8 },
  row: { flexDirection: 'row', marginBottom: 6 },
  headerCell: {
    flex: 1,
    backgroundColor: '#1a3a6e',
    color: '#fff',
    padding: 8,
    fontSize: 11,
    textAlign: 'center',
    marginHorizontal: 2,
    borderRadius: 6
  },
  timeCell: {
    flex: 1,
    backgroundColor: '#eef3fb',
    color: '#333',
    padding: 8,
    fontSize: 11,
    textAlign: 'center',
    marginHorizontal: 2,
    borderRadius: 6
  },
  cell: {
    flex: 1,
    backgroundColor: '#f8fbff',
    color: '#333',
    padding: 8,
    fontSize: 11,
    textAlign: 'center',
    marginHorizontal: 2,
    borderRadius: 6
  },
  button: { backgroundColor: '#1a3a6e', padding: 14, borderRadius: 12, marginTop: 16 },
  buttonText: { color: '#fff', textAlign: 'center', fontWeight: '600' }
});