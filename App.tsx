import { Pressable, StyleSheet, Text, View, ScrollView, useWindowDimensions } from 'react-native';
import { useState, useEffect } from 'react';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { BASIC, EXTENDED } from './src/keys';
import Keypad from './src/components/Keypad';
import * as SplashScreen from 'expo-splash-screen';
import { evaluate } from './src/logic/evaluate';
const OPERATORS: RegExp = /[+×÷−^]/;

SplashScreen.preventAutoHideAsync();
SplashScreen.setOptions({ duration: 400, fade: true });


export default function App() {

  const [expression, setExpression] = useState('');
  const { width, height } = useWindowDimensions();
  const landscape = width > height;

  useEffect(() => {
      SplashScreen.hideAsync();
  }, []);

  function onPress(symbol: string): void {
    switch (symbol) {
      case 'AC': setExpression(''); break;
      case '±': setExpression(addBeforeNum('-')); break;
      case '√': setExpression(addBeforeNum('√')); break;
      case '1/x': setExpression(addBeforeNum('1/')); break;
      case '⌫': setExpression(expression.slice(0, -1)); break;
      case '=': {
          const result = evaluate(expression);

          if (typeof result === 'number') {
            setExpression(Number(result.toFixed(3)));
          } else {
            setExpression(result.error);
          }

          break;
      }
      default: setExpression(expression + symbol);
    }
  }

   function findLast(): number {

    if(!expression.match(OPERATORS))
      return -1;

    let index: number = expression.length;

      for (index; index > 0; index--) {
        if(expression.charAt(index).match(OPERATORS)) {
          break;
        }
     }

     return index;
  }

  function removeSymbol(index: number, symbol: string) {
  if (symbol === '-' && expression[index + 1] === '(') {
    return expression.substr(0, index + 1) +
      expression.substr(index + 3).replace(')', '');
  }

    return expression.substr(0, index + 1) + expression.substr(index + 2);
  }


  function addSymbol(index: number, symbol: string) {
    if (symbol === '-') {
      if (expression[index + 1] === '(' && expression[index + 2] === '-') {
        const closingIndex = expression.indexOf(')', index + 3);

        if (closingIndex !== -1) {
          return expression.substring(0, index + 1) +
            expression.substring(index + 3, closingIndex) +
            expression.substring(closingIndex + 1);
        }
      }

      const next = expression[index + 1];

      if (!next || !/[0-9.]/.test(next) || next === '0') {
        return expression;
      }

      return expression.substring(0, index + 1) +
        '(-' + expression.substring(index + 1) + ')';
    }

    return expression.substring(0, index + 1) +
      symbol + expression.substring(index + 1);
  }


  function addBeforeNum(symbol: string): string {
    const index: number = findLast();

    if(expression.charAt(index + 1) === symbol) {
      return removeSymbol(index, symbol);
    }

    return addSymbol(index, symbol);
  }


  const BasicKeypad = () => {
    return (
      <Keypad keys={BASIC} onPress={onPress}/>
    )
  }

  const ExtendedKeypad = () => {
    return (
      <Keypad keys={EXTENDED} onPress={onPress}/>
    )
  }
  
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{flex: 1}} edges={['top', 'bottom', 'left', 'right']}>
        <View style={styles.container}>

          <ScrollView horizontal={true} style={styles.expression}>
            <Text style={styles.expressionText}>{expression}</Text>
          </ScrollView>

          { !landscape && (
            <BasicKeypad />
          )}

          { landscape && (
            <View style={styles.basic}>
              <View style={{ flex: 2 }}>
                <BasicKeypad />
              </View>
              <View style={{ flex: 1}}>
                <ExtendedKeypad />
              </View>
            </View>
          )} 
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
  basic: {
    flex: 1,
    gap: 10,
    flexDirection: "row",
  },
});
