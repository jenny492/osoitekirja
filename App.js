import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Map from './Map';
import MyPlaces from './MyPlaces';
import { PaperProvider, Appbar } from 'react-native-paper';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <PaperProvider>
      <Appbar.Header elevated>
        <Appbar.Content title="GitExplorer" />
      </Appbar.Header>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen name="Map" component={Map} />
          <Stack.Screen name="MyPlaces" component={MyPlaces} />
        </Stack.Navigator>
      </NavigationContainer>
    </PaperProvider>
  );
};
