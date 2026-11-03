import { View, StyleSheet } from 'react-native';
import type { Key } from '../keys';
import CalculatorKey from './CalculatorKey';

export type KeypadProps = {
  keys: Key[][];
  onPress: (label: string) => void;
};

export default function Keypad({ keys, onPress }: KeypadProps) {
	return (
		<>
			{keys.map((row, rowIndex) => (
				<View key={rowIndex} style={styles.row}>
					{row.map((item) => (
						<CalculatorKey key={item.label} item={item} onPress={onPress} />
					))}
				</View>
			))}
		</>
	);
}

const styles = StyleSheet.create({
  row: {
  	flex: 1,
    flexDirection: 'row',
    gap: 10,
  },
});