import { ScrollView, Pressable } from 'react-native';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { PRESET_ICONS } from '@/constants/icons';
import { Colors } from '@/constants/colors';

type Props = {
  selected: string;
  onSelect: (icon: string) => void;
};

export function IconPicker({ selected, onSelect }: Props) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ gap: 8, paddingVertical: 4 }}
    >
      {PRESET_ICONS.map((icon) => {
        const isSelected = icon === selected;
        return (
          <Pressable
            key={icon}
            onPress={() => onSelect(icon)}
            style={{
              width: 50,
              height: 50,
              borderRadius: 12,
              borderWidth: 2,
              borderColor: isSelected ? Colors.text : Colors.border,
              backgroundColor: isSelected ? Colors.text : Colors.background,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <IconSymbol
              name={icon as any}
              size={22}
              color={isSelected ? Colors.background : Colors.text}
            />
          </Pressable>
        );
      })}
    </ScrollView>
  );
}
