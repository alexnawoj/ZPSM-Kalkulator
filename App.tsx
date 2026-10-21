import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>

      <View style={styles.header}>
        <Text>Header</Text>
      </View>

        <View style={styles.mid}>
          <View style={styles.number}>
            <Text>1</Text>
          </View>

          <View style={styles.number}>
            <Text>2</Text>
          </View>

          <View style={styles.number}>
            <Text>3</Text>
          </View>
        </View>

        <View style={styles.footer}>
            <Text>Footer</Text>
          </View>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  number: {
      backgroundColor: '#04eb17',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 50,
      borderRadius: 10,
  },
  header: {
    backgroundColor: "gray",
    padding: 16,
    alignItems: 'center',
  },
  mid: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  footer: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: "gray",
    padding: 16,
  }
});