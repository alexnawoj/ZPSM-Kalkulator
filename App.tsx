import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>

      <View style={styles.header}>
        <Text style={styles.headerText}>Header</Text>
      </View>

        <View style={styles.mid}>
          <View style={styles.tile}>
            <Text style={styles.tileText}>1</Text>
          </View>

          <View style={styles.tile}>
            <Text style={styles.tileText}>2</Text>
          </View>

          <View style={styles.tile}>
            <Text style={styles.tileText}>3</Text>
          </View>

          <View style={styles.tile}>
            <Text style={styles.tileText}>4</Text>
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
  tile: {
      backgroundColor: '#e8f4f6',
      color: "#01595d",
      alignItems: 'center',
      justifyContent: 'center',
      padding: 40,
      borderRadius: 20,
  },
  tileText: {
      fontSize: 30,
  },
  header: {
    backgroundColor: "#1a3a5c",
    padding: 16,
    height: 70,
    justifyContent: 'center',
  },
  headerText: {
    fontSize: 20,
    color: "#fff"
  },
  mid: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  footer: {
    justifyContent: 'center',
    backgroundColor: "#eceff3",
    padding: 16,
    height: 50
  }
});
