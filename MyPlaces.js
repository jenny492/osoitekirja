import { StatusBar } from 'expo-status-bar';
import { Text, Button } from 'react-native-paper';
import { View } from 'react-native';

export default function MyPlaces({ navigation }) {
    return (
        <View>
            <Button onPress={() => navigation.navigate('Map')}>
                Map
            </Button>
            <StatusBar style="auto" />
        </View>
    );
}