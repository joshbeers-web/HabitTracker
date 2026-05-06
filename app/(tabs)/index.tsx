import { View, Text, FlatList, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from 'expo-router';
import { useCallback } from 'react';
import { useHabits } from '@/hooks/use-habits';
import { useHabitLogs } from '@/hooks/use-habit-logs';
import { HabitCard } from '@/components/habits/habit-card';
import { EmptyState } from '@/components/ui/empty-state';
import { Colors } from '@/constants/colors';

function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });
}

export default function TodayScreen() {
  const { habits, refresh: refreshHabits } = useHabits();
  const { toggle, isCompleted, refresh: refreshLogs } = useHabitLogs();

  useFocusEffect(
    useCallback(() => {
      refreshHabits();
      refreshLogs();
    }, [refreshHabits, refreshLogs])
  );

  const completedCount = habits.filter((h) => isCompleted(h.id)).length;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Today</Text>
        <Text style={styles.date}>{formatDate(new Date())}</Text>
        {habits.length > 0 && (
          <Text style={styles.progress}>
            {completedCount} of {habits.length} completed
          </Text>
        )}
      </View>

      {habits.length === 0 ? (
        <EmptyState
          icon="checkmark.circle.fill"
          message="No habits yet"
          subMessage="Add habits in the Manage tab to get started"
        />
      ) : (
        <FlatList
          data={habits}
          keyExtractor={(h) => String(h.id)}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          renderItem={({ item }) => (
            <HabitCard
              habit={item}
              completed={isCompleted(item.id)}
              onToggle={() => toggle(item.id)}
            />
          )}
          contentContainerStyle={styles.list}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    padding: 20,
    paddingBottom: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.border,
  },
  title: {
    fontSize: 34,
    fontWeight: '700',
    color: Colors.text,
    letterSpacing: 0.3,
  },
  date: {
    fontSize: 15,
    color: Colors.textMuted,
    marginTop: 2,
  },
  progress: {
    fontSize: 14,
    color: Colors.textMuted,
    marginTop: 6,
    fontWeight: '500',
  },
  list: {
    paddingTop: 8,
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: Colors.border,
    marginLeft: 16,
  },
});
