// Fallback for using MaterialIcons on Android and web.

import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { SymbolWeight, SymbolViewProps } from 'expo-symbols';
import { ComponentProps } from 'react';
import { OpaqueColorValue, type StyleProp, type TextStyle } from 'react-native';

type IconMapping = Record<SymbolViewProps['name'], ComponentProps<typeof MaterialIcons>['name']>;
type IconSymbolName = keyof typeof MAPPING;

/**
 * Add your SF Symbols to Material Icons mappings here.
 * - see Material Icons in the [Icons Directory](https://icons.expo.fyi).
 * - see SF Symbols in the [SF Symbols](https://developer.apple.com/sf-symbols/) app.
 */
const MAPPING = {
  // Original
  'house.fill': 'home',
  'paperplane.fill': 'send',
  'chevron.left.forwardslash.chevron.right': 'code',
  'chevron.right': 'chevron-right',
  // Navigation & UI
  'checkmark.circle.fill': 'check-circle',
  'checkmark.circle': 'check-circle-outline',
  'checkmark': 'check',
  'chart.bar.fill': 'bar-chart',
  'chart.bar': 'bar-chart',
  'list.bullet': 'list',
  'plus': 'add',
  'trash': 'delete',
  'pencil': 'edit',
  // Habit icons
  'star.fill': 'star',
  'flame.fill': 'local-fire-department',
  'figure.run': 'directions-run',
  'book.fill': 'menu-book',
  'heart.fill': 'favorite',
  'drop.fill': 'water-drop',
  'moon.fill': 'bedtime',
  'sun.max.fill': 'wb-sunny',
  'dumbbell.fill': 'fitness-center',
  'fork.knife': 'restaurant',
  'music.note': 'music-note',
  'bicycle': 'directions-bike',
  'leaf.fill': 'eco',
  'bed.double.fill': 'hotel',
  'figure.walk': 'directions-walk',
  'cup.and.saucer.fill': 'coffee',
  'paintbrush.fill': 'brush',
  'map.fill': 'map',
  'camera.fill': 'camera-alt',
  'pills.fill': 'medication',
  'figure.yoga': 'self-improvement',
  'laptopcomputer': 'laptop',
  'brain.head.profile': 'psychology',
} as IconMapping;

/**
 * An icon component that uses native SF Symbols on iOS, and Material Icons on Android and web.
 * This ensures a consistent look across platforms, and optimal resource usage.
 * Icon `name`s are based on SF Symbols and require manual mapping to Material Icons.
 */
export function IconSymbol({
  name,
  size = 24,
  color,
  style,
}: {
  name: IconSymbolName;
  size?: number;
  color: string | OpaqueColorValue;
  style?: StyleProp<TextStyle>;
  weight?: SymbolWeight;
}) {
  return <MaterialIcons color={color} size={size} name={MAPPING[name]} style={style} />;
}
