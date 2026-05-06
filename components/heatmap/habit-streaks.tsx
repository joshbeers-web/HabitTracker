import { View, Text, StyleSheet } from 'react-native';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/colors';

export type HabitStreak = {
  id: number;
  name: string;
  icon: string;
  currentStreak: number;
};

type Props = {
  habitStreaks: HabitStreak[];
};

export function HabitStreaks({ habitStreaks }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Streaks</Text>
      <View style={styles.list}>
        {habitStreaks.map((item, index) => (
          <View key={item.id}>
            {index > 0 && <View style={styles.separator} />}
            <View style={styles.row}>
              <View style={styles.iconContainer}>
                <IconSymbol name={item.icon as any} size={18} color={Colors.text} />
              </View>
              <Text style={styles.name} numberOfLines={1}>
                {item.name}
              </Text>
              <View style={styles.streakBadge}>
                <Text style={styles.streakValue}>{item.currentStreak}</Text>
                <Text style={styles.streakUnit}>d</Text>
              </View>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 20,
    marginTop: 24,
  },
  heading: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 10,
  },
  list: {
    borderRadius: 14,
    backgroundColor: Colors.inputBackground,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 12,
  },
  iconContainer: {
    width: 34,
    height: 34,
    borderRadius: 8,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: {
    flex: 1,
    fontSize: 15,
    color: Colors.text,
  },
  streakBadge: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 1,
  },
  streakValue: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.text,
  },
  streakUnit: {
    fontSize: 13,
    fontWeight: '500',
    color: Colors.textMuted,
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: Colors.border,
    marginLeft: 60,
  },
});
