import { Pressable, StyleSheet, Text, View, ScrollView } from 'react-native';
import { useState } from 'react';

export default function App() {

  type SymbolProps = {
    symbol: string;
  }

  const [expression, setExpression] = useState('');
  const symbols: string[] = ['AC', '±', '%', '÷', '7', '8', '9', '×', '4', '5', '6', '-', '1', '2', '3', '+', '0', '.', '⌫', '='];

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

  const GridBuilder = () => {
    let index: number = 0;
    let rows = [];

    for (let i = 0; i < 5; i++) {
      const buttons = [];

      for (let j = 0; j < 4; j++) {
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

    return (
      <View style={styles.grid}>
        {rows}
      </View>
    );
  }
  
  return (
    <View style={styles.container}>

      <ScrollView horizontal={true} style={styles.expression}>
        <Text style={styles.expressionText}>{expression}</Text>
      </ScrollView>
        
      <GridBuilder />
        
    </View>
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
    marginBottom: 10,
  },
  expressionText: {
    color: '#1a3a5c',
    fontSize: 40,
    padding: 20,
    textAlign: 'right',
  },
  grid: {
    flex: 1,
    gap: 10,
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
  },
  buttonText: {
    color: '#1a3a5c',
    fontSize: 30,
  },
});