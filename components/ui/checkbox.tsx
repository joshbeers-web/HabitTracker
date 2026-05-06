import { Pressable } from 'react-native';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/colors';

type Props = {
  checked: boolean;
  onPress?: () => void;
  size?: number;
};

export function Checkbox({ checked, onPress, size = 24 }: Props) {
  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      hitSlop={8}
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.25,
        borderWidth: 2,
        borderColor: Colors.text,
        backgroundColor: checked ? Colors.text : 'transparent',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {checked && (
        <IconSymbol name="checkmark" size={size * 0.55} color={Colors.background} />
      )}
    </Pressable>
  );
}
