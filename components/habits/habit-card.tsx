import { View, Text, Pressable } from 'react-native';
import { Checkbox } from '@/components/ui/checkbox';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/colors';
import type { Habit } from '@/db/habits';

type Props = {
  habit: Habit;
  completed: boolean;
  onToggle: () => void;
};

export function HabitCard({ habit, completed, onToggle }: Props) {
  return (
    <Pressable
      onPress={onToggle}
      style={({ pressed }) => ({
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
        paddingHorizontal: 16,
        paddingVertical: 14,
        backgroundColor: Colors.background,
        opacity: pressed ? 0.6 : 1,
      })}
    >
      <Checkbox checked={completed} />
      <View
        style={{
          width: 40,
          height: 40,
          borderRadius: 10,
          backgroundColor: completed ? Colors.text : Colors.inputBackground,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <IconSymbol
          name={habit.icon as any}
          size={20}
          color={completed ? Colors.background : Colors.text}
        />
      </View>
      <Text
        style={{
          flex: 1,
          fontSize: 17,
          color: Colors.text,
          textDecorationLine: completed ? 'line-through' : 'none',
          opacity: completed ? 0.4 : 1,
        }}
        numberOfLines={1}
      >
        {habit.name}
      </Text>
    </Pressable>
  );
}
