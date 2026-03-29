import { StatusBar } from 'expo-status-bar';
import MapView, { Marker } from 'react-native-maps';
import { Text } from 'react-native-paper';
import { View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Map({ route }) {

  const { coordinates } = route.params;
  console.log(coordinates);

  return (
    <SafeAreaView style={styles.container}>
      <MapView
        style={{ width: '100%', height: '100%', flex: 1 }}
        region={coordinates}>
        <Marker
          coordinate={coordinates} />
      </MapView>
      <StatusBar style="auto" />
    </SafeAreaView>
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