import {
  Modal,
  View,
  Text,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { useState, useEffect } from 'react';
import { IconPicker } from '@/components/ui/icon-picker';
import { Colors } from '@/constants/colors';
import { PRESET_ICONS } from '@/constants/icons';
import type { Habit } from '@/db/habits';

type Props = {
  visible: boolean;
  habit?: Habit | null;
  onSave: (name: string, icon: string) => void;
  onCancel: () => void;
};

export function HabitForm({ visible, habit, onSave, onCancel }: Props) {
  const [name, setName] = useState('');
  const [icon, setIcon] = useState<string>(PRESET_ICONS[0]);

  useEffect(() => {
    if (visible) {
      setName(habit?.name ?? '');
      setIcon(habit?.icon ?? PRESET_ICONS[0]);
    }
  }, [visible, habit]);

  const handleSave = () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    onSave(trimmed, icon);
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onCancel}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.container}
      >
        <View style={styles.inner}>
          <View style={styles.header}>
            <Text style={styles.title}>{habit ? 'Edit Habit' : 'New Habit'}</Text>
            <Pressable onPress={onCancel} hitSlop={8}>
              <Text style={styles.cancelText}>Cancel</Text>
            </Pressable>
          </View>

          <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
            <Text style={styles.label}>Name</Text>
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="e.g. Morning Run"
              placeholderTextColor={Colors.textMuted}
              autoFocus
              returnKeyType="done"
              onSubmitEditing={handleSave}
              style={styles.input}
            />

            <Text style={[styles.label, { marginTop: 24 }]}>Icon</Text>
            <IconPicker selected={icon} onSelect={setIcon} />
          </ScrollView>

          <Pressable
            onPress={handleSave}
            style={({ pressed }) => [styles.saveButton, { opacity: pressed ? 0.75 : 1 }]}
          >
            <Text style={styles.saveButtonText}>Save Habit</Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  inner: {
    flex: 1,
    padding: 20,
    paddingTop: 24,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 32,
  },
  title: {
    flex: 1,
    fontSize: 20,
    fontWeight: '700',
    color: Colors.text,
  },
  cancelText: {
    fontSize: 16,
    color: Colors.textMuted,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textMuted,
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  input: {
    fontSize: 17,
    color: Colors.text,
    backgroundColor: Colors.inputBackground,
    padding: 14,
    borderRadius: 12,
  },
  saveButton: {
    backgroundColor: Colors.text,
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 16,
  },
  saveButtonText: {
    fontSize: 17,
    fontWeight: '600',
    color: Colors.background,
  },
});
