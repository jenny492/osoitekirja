import { StatusBar } from 'expo-status-bar';
import MapView, { Marker } from 'react-native-maps';
import { Text } from 'react-native-paper';
import { View } from 'react-native';

export default function Map({ route }) {

  const { coordinates } = route.params;

  return (
    <View>
      <MapView
        style={{ width: '100%', height: '100%', flex: 1 }}
        region={coordinates}>
        <Marker
          coordinate={coordinates} />
      </MapView>
      <StatusBar style="auto" />
    </View>
  );
}