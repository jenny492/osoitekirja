import { StatusBar } from 'expo-status-bar';
import { Text, Button, TextInput, Divider } from 'react-native-paper';
import { FlatList, View } from 'react-native';
import { useState } from 'react';

export default function MyPlaces({ navigation }) {

    const [places, setPlaces] = useState([]);
    const [address, setAddress] = useState('');
    const [coordinates, setCoordinates] = useState('');

    const saveAddress = async () => {

    };

    return (
        <View>
            <Text>PLACEFINDER</Text>
            <TextInput
                style={{ width: '90%', marginBottom: 10 }}
                label="Address"
                value={address}
                onChangeText={text => setAddress(text)}
            />
            <Button onPress={saveAddress}>
                Save
            </Button>
            <FlatList
                data={places}
                keyExtractor={item => item.id.toString()}
                renderItem={({ item }) =>
                    <View>
                        <Text>{address}</Text>
                        <Text>show on map</Text>
                        <Divider />
                    </View>}
            />
            <Button onPress={() => navigation.navigate('Map')}>
                Map
            </Button>
            <StatusBar style="auto" />
        </View>
    );
}