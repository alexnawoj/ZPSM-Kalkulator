import { StatusBar } from 'expo-status-bar';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useState } from 'react';

type NameProps = {
  name: string;
}

const Print = (props: NameProps) => {
  return (
    <View style={styles.card}>
        <Text>{props.name}</Text>
        <Text>Zaawansowane programowanie systemów mobilnych</Text>
    </View>
  )
}

export default function App() {

  const [visible, setVisible] = useState(true);

  const Label = () => (
    <Text style={styles.buttonLabel}>{visible ? "Hide" : "Show"}</Text>
  );

  
  return (
    <View style={styles.container}>

      <Pressable onPress={() => setVisible(!visible)} style={styles.button}>
        <Label />
      </Pressable>

      {visible && (
          <Print name="Alicja Nawój" />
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
    alignItems: 'center',
  },
  button: {
      backgroundColor: '#006e73',
      borderRadius: 10,
      color: 'white',
      padding: 20,
  },
  buttonLabel: {
      color: 'white',
  },
  card: {
      backgroundColor: '#f1f8f1',
      borderColor: '#a2c6a4',
      borderStyle: 'solid',
      borderWidth: 2,
      borderRadius: 10,
      padding: 10,
      height: 100,
      justifyContent: 'center',
      alignItems: 'center',
  }
});