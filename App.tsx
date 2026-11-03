import { Pressable, StyleSheet, Text, View, ScrollView, useWindowDimensions } from 'react-native';
import { useState } from 'react';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { BASIC, EXTENDED } from './src/keys';
import Keypad from './src/components/Keypad';
import * as SplashScreen from 'expo-splash-screen';

SplashScreen.preventAutoHideAsync();
SplashScreen.setOptions({ duration: 400, fade: true });


export default function App() {

  const [expression, setExpression] = useState('');
  const [isLandscape, setIsLandscape] = useState(getOrientation());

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

  const GridBuilder = () => {
    const isLandscape = getOrientation();

    if (isLandscape) {

       return (
          <View style={styles.landscape}>
            <View style={{ flex: 2 }}>
              <Keypad keys={BASIC} onPress={onPress}/>
            </View>
            
            <View style={{ flex: 1 }}>
              <Keypad keys={EXTENDED} onPress={onPress}/>
            </View>
          </View>
      );
    }

    return (
      <View style={styles.grid}>
         <Keypad keys={BASIC} onPress={onPress}/>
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

          { isLandscape && (

            )

          }
            
          <GridBuilder />
            
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );

    SplashScreen.hideAsync();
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
});
