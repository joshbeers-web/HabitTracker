import { View, Text } from 'react-native';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/colors';

type Props = {
  icon: string;
  message: string;
  subMessage?: string;
};

export function EmptyState({ icon, message, subMessage }: Props) {
  return (
    <View
      style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12,
        padding: 32,
      }}
    >
      <IconSymbol name={icon as any} size={52} color={Colors.border} />
      <Text
        style={{
          fontSize: 17,
          fontWeight: '600',
          color: Colors.textMuted,
          textAlign: 'center',
        }}
      >
        {message}
      </Text>
      {subMessage && (
        <Text style={{ fontSize: 14, color: Colors.textMuted, textAlign: 'center' }}>
          {subMessage}
        </Text>
      )}
    </View>
  );
}
