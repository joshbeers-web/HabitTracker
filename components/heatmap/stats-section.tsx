import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '@/constants/colors';

type StatCardProps = {
  value: string;
  label: string;
};

function StatCard({ value, label }: StatCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

type Props = {
  totalHabits: number;
  averageCompletion: number;
  bestStreak: number;
};

export function StatsSection({ totalHabits, averageCompletion, bestStreak }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Overview</Text>
      <View style={styles.cards}>
        <StatCard value={String(totalHabits)} label="Active Habits" />
        <View style={styles.divider} />
        <StatCard value={`${averageCompletion}%`} label="Avg Completion" />
        <View style={styles.divider} />
        <StatCard value={`${bestStreak}d`} label="Best Streak" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 20,
    marginTop: 20,
  },
  heading: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 10,
  },
  cards: {
    flexDirection: 'row',
    borderRadius: 14,
    backgroundColor: Colors.inputBackground,
    paddingVertical: 18,
    paddingHorizontal: 8,
    alignItems: 'center',
  },
  card: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  value: {
    fontSize: 26,
    fontWeight: '700',
    color: Colors.text,
  },
  label: {
    fontSize: 12,
    color: Colors.textMuted,
    textAlign: 'center',
  },
  divider: {
    width: StyleSheet.hairlineWidth,
    height: 40,
    backgroundColor: Colors.border,
  },
});
