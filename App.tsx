import { Pressable, StyleSheet, Text, View, ScrollView, useWindowDimensions } from 'react-native';
import { useState, useEffect } from 'react';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { BASIC, EXTENDED } from './src/keys';
import Keypad from './src/components/Keypad';
import * as SplashScreen from 'expo-splash-screen';
import { evaluate } from './src/logic/evaluate';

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
      case '±': {
        // TODO
        break;
      }
      case '1/x': setExpression('1/' + expression); break;
      case '⌫': setExpression(expression.slice(0, -1)); break;
      case '=': setExpression(+evaluate(expression).toFixed(3)); break;
      default: setExpression(expression + symbol);
    }
  }

  // function findLast() {
  //   while ()
  //   for (let i = expression.length; i > 0; i--) {

  //   } 
  // }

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
