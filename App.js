import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import Soma from './Componentes/Soma';
export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      <Soma />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
