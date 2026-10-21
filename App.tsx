import { StatusBar } from 'expo-status-bar';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useState } from 'react';

export default function App() {
  const [visible, setVisible] = useState(true);
  return (
    <View style={styles.container}>

      <Pressable onPress={() => setVisible(!visible)} style={styles.button}>
        <Text style={styles.buttonLabel}>Show / hide</Text>
      </Pressable>

      {visible && (
        <View style={styles.card}>
          <Text>Jan Kowalski</Text>
        </View>
      )}

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
  },
  button: {
      backgroundColor: 'darkgreen',
      borderRadius: 10,
      color: 'white',
  },
  buttonLabel: {

  },
  card: {
      backgroundColor: 'lightgreen',
      borderColor: 'green',
      borderRadius: 10,
      color: 'black'
  }
});