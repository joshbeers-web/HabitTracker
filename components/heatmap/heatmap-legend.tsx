import { View, Text } from 'react-native';
import { Colors } from '@/constants/colors';

export function HeatmapLegend() {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, justifyContent: 'flex-end' }}>
      <Text style={{ fontSize: 12, color: Colors.textMuted }}>Less</Text>
      {Colors.heatmap.map((color, i) => (
        <View
          key={i}
          style={{
            width: 13,
            height: 13,
            borderRadius: 3,
            backgroundColor: color,
          }}
        />
      ))}
      <Text style={{ fontSize: 12, color: Colors.textMuted }}>More</Text>
    </View>
  );
}
