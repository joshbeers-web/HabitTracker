import { View } from 'react-native';
import { Colors } from '@/constants/colors';

type Props = {
  intensity: number;
  size: number;
};

export function HeatmapCell({ intensity, size }: Props) {
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.2,
        backgroundColor: Colors.heatmap[intensity],
      }}
    />
  );
}
