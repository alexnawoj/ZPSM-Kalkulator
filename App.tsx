import { Pressable, StyleSheet, Text, View, ScrollView, useWindowDimensions } from 'react-native';
import { useState } from 'react';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import type { Key } from './src/keys';
import { BASIC, EXTENDED } from './src/keys';
import { CalculatorKey } from './src/components/CalculatorKey'


type Keypad = {
    numCols: number,
    numRows: number,
};

const basic: Keypad = {
  numCols: 4,
  numRows: 5,
};

const extended: Keypad = {
  numCols: 2,
  numRows: 3,
};


export default function App() {

  const [expression, setExpression] = useState('');

  function onPress(symbol: string): void {
    switch (symbol) {
      case 'AC': setExpression(''); break;
      case '⌫': setExpression(expression.slice(0, -1)); break;
      default: setExpression(expression + symbol);
    }
  }


  function getOrientation(): boolean {
    const { width, height } = useWindowDimensions();
    return width > height;
  }

  function buildKeypad(symbols: Key[][], numCols: number, numRows: number) {
    let index: number = 0;
    let rows = [];

    for (let i = 0; i < numRows; i++) {
      const buttons = [];

      for (let j = 0; j < numCols; j++) {
          const item = symbols[index++][0];
          buttons.push(
              <CalculatorKey item={item} onPress={() => onPress(item.label)} />
          );
      }

      rows.push(
        <View key={i} style={styles.row}>
          {buttons}
        </View>
      );
    }

    return rows;
  }

  const GridBuilder = () => {
    const isLandscape = getOrientation();

    if (isLandscape) {

       return (
          <View style={styles.landscape}>
            <View style={{ flex: 2 }}>
              {buildKeypad(BASIC, basic.numCols, basic.numRows)}
            </View>
            
            <View style={{ flex: 1 }}>
              {buildKeypad(EXTENDED, extended.numCols, extended.numRows)}
            </View>
          </View>
      );
    }

    return (
      <View style={styles.grid}>
         {buildKeypad(BASIC, basic.numCols, basic.numRows)}
      </View>
    );
  }
  
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{flex: 1}} edges={['top', 'bottom', 'left', 'right']}>
        <View style={styles.container}>

          <ScrollView horizontal={true} style={styles.expression}>
            <Text style={styles.expressionText}>{expression}</Text>
          </ScrollView>
            
          <GridBuilder />
            
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    margin: 20,
  },
  expression: {
    height: 100,
    flexGrow: 0,
    flexDirection: 'row',
    backgroundColor: '#f4f5f7',
    borderRadius: 10,
  },
  expressionText: {
    color: '#1a3a5c',
    fontSize: 40,
    padding: 20,
  },
  grid: {
    flex: 1,
    gap: 10,
  },
  landscape: {
    flex: 1,
    gap: 10,
    flexDirection: 'row',
  },
  row: {
    flex: 1,
    flexDirection: 'row',
    gap: 10,
  },
});