import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from 'expo-router';
import { useCallback } from 'react';
import { useHeatmapData } from '@/hooks/use-heatmap-data';
import { HeatmapGrid } from '@/components/heatmap/heatmap-grid';
import { HeatmapLegend } from '@/components/heatmap/heatmap-legend';
import { StatsSection } from '@/components/heatmap/stats-section';
import { HabitStreaks } from '@/components/heatmap/habit-streaks';
import { EmptyState } from '@/components/ui/empty-state';
import { Colors } from '@/constants/colors';

export default function HeatmapScreen() {
  const { logs, totalHabits, averageCompletion, bestStreak, habitStreaks, refresh } = useHeatmapData();

  useFocusEffect(
    useCallback(() => {
      refresh();
    }, [refresh])
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Stats</Text>
        <Text style={styles.subtitle}>Last 3 months</Text>
      </View>

      {totalHabits === 0 ? (
        <EmptyState
          icon="chart.bar.fill"
          message="No data yet"
          subMessage="Add habits and start checking them off"
        />
      ) : (
        <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
          <StatsSection
            totalHabits={totalHabits}
            averageCompletion={averageCompletion}
            bestStreak={bestStreak}
          />
          <View style={styles.gridSection}>
            <Text style={styles.sectionHeading}>Consistency</Text>
            <HeatmapGrid logs={logs} totalHabits={totalHabits} />
          </View>
          <View style={styles.legendContainer}>
            <HeatmapLegend />
          </View>
          <HabitStreaks habitStreaks={habitStreaks} />
        </ScrollView>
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
    paddingBottom: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.border,
  },
  title: {
    fontSize: 34,
    fontWeight: '700',
    color: Colors.text,
    letterSpacing: 0.3,
  },
  subtitle: {
    fontSize: 15,
    color: Colors.textMuted,
    marginTop: 2,
  },
  gridSection: {
    marginTop: 24,
  },
  sectionHeading: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 10,
    marginHorizontal: 20,
  },
  legendContainer: {
    paddingHorizontal: 20,
    marginTop: 12,
    marginBottom: 8,
  },
});
