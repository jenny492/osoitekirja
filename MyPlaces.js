import { StatusBar } from 'expo-status-bar';
import { Text, Button } from 'react-native-paper';
import { View } from 'react-native';

export default function MyPlaces({ navigation }) {
  return (
    <View>
      <Text>My Places</Text>
      <Button
        title="Map"
        onPress={() => navigation.navigate('Map')}
      />
      <StatusBar style="auto" />
    </View>
  );
}