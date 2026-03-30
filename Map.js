import { StatusBar } from 'expo-status-bar';
import MapView, { Marker } from 'react-native-maps';
import { View, StyleSheet } from 'react-native';

export default function Map({ route }) {

  const { coordinates } = route.params;

  return (
    <View>
      <MapView
        style={styles.map}
        region={coordinates}>
        <Marker
          coordinate={coordinates} />
      </MapView>
      <StatusBar style="auto" />
    </View>
  );
};

const styles = StyleSheet.create({
  map: {
    width: '100%',
    height: '100%',
  },
});