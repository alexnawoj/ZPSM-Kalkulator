import { Pressable, StyleSheet, Text, View, ScrollView, useWindowDimensions } from 'react-native';
import { useState } from 'react';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';


type Keypad = {
    numCols: number,
    numButtons: number,
    keys: string[],
};

const basic: Keypad = {
  numCols: 4,
  numButtons: 4,
  keys: ['AC', '±', '%', '÷', '7', '8', '9', '×', '4', '5', '6', '-', '1', '2', '3', '+', '0', '.', '⌫', '='],
};

const extended: Keypad = {
  numCols: 2,
  numButtons: 3, // why
  keys: ['(', ')', '^', '√', '1/x', 'π'],
};


export default function App() {

  const [expression, setExpression] = useState('');

  function press(symbol: string): void {
    switch (symbol) {
      case 'AC': setExpression(''); break;
      case '⌫': setExpression(expression.slice(0, -1)); break;
      default: setExpression(expression + symbol);
    }
  }

  const Button = ({ symbol }: { symbol: string }) => {
    return (
      <Pressable
        onPress={() => press(symbol)}
        style={styles.button}>

          <Text style={styles.buttonText}>{symbol}</Text>
      </Pressable>
    );
  };


  function getOrientation(): boolean {
    const { width, height } = useWindowDimensions();
    return width > height;
  }

  function buildKeypad(symbols: string[], numCols: number, numButtons: number) {
    let index: number = 0;
    let rows = [];

    for (let i = 0; i < numButtons; i++) {
      const buttons = [];

      for (let j = 0; j < numCols; j++) {
          buttons.push(
              <Button key={j} symbol={symbols[index++]} />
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
              {buildKeypad(basic.keys, basic.numCols, basic.numButtons)}
            </View>
            
            <View style={{ flex: 1 }}>
              {buildKeypad(extended.keys, extended.numCols, extended.numButtons)}
            </View>
          </View>
      );
    }

    return (
      <View style={styles.grid}>
         {buildKeypad(basic.keys, basic.numCols, basic.numButtons)}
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
  button: {
    flex: 1,
    backgroundColor: '#eceff3',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
    marginTop: 10,
  },
  buttonText: {
    color: '#1a3a5c',
    fontSize: 30,
  },
});