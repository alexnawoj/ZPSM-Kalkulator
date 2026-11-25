import { Pressable, StyleSheet, Text } from 'react-native';
import type { Key, KeyRole } from '../keys';

type CalculatorProps = {
  item: Key;
  onPress: (label: string) => void;
};

export default function CalculatorKey({ item, onPress }: CalculatorProps) {
    return (
      <Pressable
        onPress={() => onPress(item.label)}
        style={[styles.key, ROLE_VIEW[item.role], { flex: item.span ?? 1 } ]}>

        <Text style={styles.keyText}>{item.label}</Text>
      </Pressable>
    );
  };

const styles = StyleSheet.create({
  key: {
    flex: 1,
    backgroundColor: '#eceff3',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
    marginTop: 10,
  },
  keyText: {
    color: '#1a3a5c',
    fontSize: 30,
  },
  digitKey: {
    backgroundColor: '#92a8d1',
  },
  operatorKey: {
    backgroundColor: '#abb1cf',
  },
  equalsKey: {
    backgroundColor: '#c5b9cd',
  },
  clearKey: {
    backgroundColor: '#dec2cb',
  },
  extendedKey: {
    backgroundColor: '#f7cac9',
  }
});

const ROLE_VIEW: Record<KeyRole, object> = {
  digit: styles.digitKey,
  operator: styles.operatorKey,
  equals: styles.equalsKey,
  clear: styles.clearKey,
  extended: styles.extendedKey,
};
