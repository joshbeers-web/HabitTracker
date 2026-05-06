import { View, Text, FlatList, Pressable, StyleSheet, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import { useHabits } from '@/hooks/use-habits';
import { HabitForm } from '@/components/habits/habit-form';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { EmptyState } from '@/components/ui/empty-state';
import { Colors } from '@/constants/colors';
import type { Habit } from '@/db/habits';

export default function ManageScreen() {
  const { habits, add, update, remove } = useHabits();
  const [formVisible, setFormVisible] = useState(false);
  const [editingHabit, setEditingHabit] = useState<Habit | null>(null);

  const openAdd = () => {
    setEditingHabit(null);
    setFormVisible(true);
  };

  const openEdit = (habit: Habit) => {
    setEditingHabit(habit);
    setFormVisible(true);
  };

  const handleSave = async (name: string, icon: string) => {
    if (editingHabit) {
      await update(editingHabit.id, name, icon);
    } else {
      await add(name, icon);
    }
    setFormVisible(false);
  };

  const handleDelete = (habit: Habit) => {
    Alert.alert(
      'Delete Habit',
      `Delete "${habit.name}"? All completion history will also be removed.`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => remove(habit.id) },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Habits</Text>
      </View>

      {habits.length === 0 ? (
        <EmptyState
          icon="list.bullet"
          message="No habits yet"
          subMessage="Tap + to add your first habit"
        />
      ) : (
        <FlatList
          data={habits}
          keyExtractor={(h) => String(h.id)}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          renderItem={({ item }) => (
            <View style={styles.row}>
              <View style={styles.iconContainer}>
                <IconSymbol name={item.icon as any} size={20} color={Colors.text} />
              </View>
              <Text style={styles.habitName} numberOfLines={1}>
                {item.name}
              </Text>
              <Pressable onPress={() => openEdit(item)} hitSlop={8} style={styles.actionBtn}>
                <IconSymbol name="pencil" size={18} color={Colors.textMuted} />
              </Pressable>
              <Pressable onPress={() => handleDelete(item)} hitSlop={8} style={styles.actionBtn}>
                <IconSymbol name="trash" size={18} color="#FF3B30" />
              </Pressable>
            </View>
          )}
          contentContainerStyle={{ paddingTop: 8 }}
        />
      )}

      <Pressable
        onPress={openAdd}
        style={({ pressed }) => [styles.fab, { opacity: pressed ? 0.8 : 1 }]}
      >
        <IconSymbol name="plus" size={26} color={Colors.background} />
      </Pressable>

      <HabitForm
        visible={formVisible}
        habit={editingHabit}
        onSave={handleSave}
        onCancel={() => setFormVisible(false)}
      />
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
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: Colors.inputBackground,
    alignItems: 'center',
    justifyContent: 'center',
  },
  habitName: {
    flex: 1,
    fontSize: 17,
    color: Colors.text,
  },
  actionBtn: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: Colors.border,
    marginLeft: 68,
  },
  fab: {
    position: 'absolute',
    bottom: 32,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.text,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
});
