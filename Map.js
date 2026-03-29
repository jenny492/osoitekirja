import { StatusBar } from 'expo-status-bar';
import MapView, { Marker } from 'react-native-maps';
import { Text } from 'react-native-paper';
import { View } from 'react-native';

export default function Map({ route }) {

  const { address } = route.params;
  const [coordinates, setCoordinates] = [''];

  const showOnMap = async () => {
    if (!address) {
      return;
    }
    const apiKey = process.env.EXPO_PUBLIC_API_KEY;
    const url = `https://maps.googleapis.com/maps/api/geocode/json?address=${address}&key=${apiKey}`;
    try {
      const response = await fetch(url);
      const data = await response.json();
      // tallennetaan koordinaatit tilaan, jotta kartta päivittyy
      setCoordinates(prev => ({
        ...prev,
        latitude: data.results[0].geometry.location.lat,
        longitude: data.results[0].geometry.location.lng,
      }))
    } catch (error) {
      console.error('Error fetching geocode data:', error);
    }
  };

  useEffect(() => { showOnMap(); }, []);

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