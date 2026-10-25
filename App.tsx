import { StatusBar } from 'expo-status-bar';
import { Pressable, StyleSheet, Text, View, ScrollView } from 'react-native';
import { useState } from 'react';

export default function App() {

  const [expression, setExpression] = useState('');

  function append(symbol: string): void {
      setExpression(expression + symbol);
  }
  
  return (
    <View style={styles.container}>

      <ScrollView horizontal={true} style={styles.expression}>
        <Text style={styles.expressionText}>{expression}</Text>
      </ScrollView>

      <View style={styles.grid}>
        
        <View style={styles.row}>
          
          <Pressable onPress={() => append('7')} style={styles.button}>
            <Text style={styles.buttonText}>7</Text>
          </Pressable>
          <Pressable onPress={() => append('8')} style={styles.button}>
            <Text style={styles.buttonText}>8</Text>
          </Pressable>
          <Pressable onPress={() => append('9')} style={styles.button}>
            <Text style={styles.buttonText}>9</Text>
          </Pressable>
          <Pressable onPress={() => append('/')} style={styles.button}>
            <Text style={styles.buttonText}>/</Text>
          </Pressable>

        </View>

        <View style={styles.row}>
          
          <Pressable onPress={() => append('7')} style={styles.button}>
            <Text style={styles.buttonText}>7</Text>
          </Pressable>
          <Pressable onPress={() => append('8')} style={styles.button}>
            <Text style={styles.buttonText}>8</Text>
          </Pressable>
          <Pressable onPress={() => append('9')} style={styles.button}>
            <Text style={styles.buttonText}>9</Text>
          </Pressable>
          <Pressable onPress={() => append('/')} style={styles.button}>
            <Text style={styles.buttonText}>/</Text>
          </Pressable>

        </View>
      </View>

      <StatusBar style="auto" />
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
  },
  expressionText: {
    color: '#1a3a5c',
    fontSize: 40,
    padding: 20,
  },
  grid: {
      flex: 1,
  },
  row: {
    marginTop: 10,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  button: {
    backgroundColor: '#eceff3',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
    borderRadius: 20,

  },
  buttonText: {
    color: '#1a3a5c',
    fontSize: 30,
  }
});