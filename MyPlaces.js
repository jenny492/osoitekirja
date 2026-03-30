import * as SQLite from 'expo-sqlite';
import { StatusBar } from 'expo-status-bar';
import { Text, Button, TextInput, Divider } from 'react-native-paper';
import { FlatList, Pressable, View } from 'react-native';
import { useState, useEffect } from 'react';

const db = SQLite.openDatabaseSync('myplacesdb');

export default function MyPlaces({ navigation }) {

    const [places, setPlaces] = useState([]);
    const [address, setAddress] = useState('');

    const initialize = async () => {
        try {
            await db.execAsync(`
        CREATE TABLE IF NOT EXISTS myplaces (id INTEGER PRIMARY KEY NOT NULL, address TEXT, coordinates TEXT);
        `);
            await updateList();
        } catch (error) {
            console.error('Could not open database', error);
        }
    }
    useEffect(() => { initialize() }, []);

    const saveAddress = async () => {
        if (address.length === 0) {
            return;
        }
        const fetchedCoordinates = await getCoordinates();

        if (!fetchedCoordinates) {
            console.error('No coordinates found for address');
            return;
        }

        try {
            await db.runAsync('INSERT INTO myplaces (address, coordinates) VALUES (?, ?)', address, JSON.stringify(fetchedCoordinates));
            await updateList();
            setAddress('');
        } catch (error) {
            console.error('Could not save to database', error)
        }
    };

    const updateList = async () => {
        try {
            const list = await db.getAllAsync('SELECT * from myplaces');
            setPlaces(list);
        } catch (error) {
            console.error('Could not update list', error)
        }
    };

    const deleteAddress = async (id) => {
        try {
            await db.runAsync('DELETE FROM myplaces WHERE id=?', id);
            await updateList();
        }
        catch (error) {
            console.error('Could not delete item', error);
        }
    };

    const getCoordinates = async () => {
        if (!address) {
            return;
        }

        const apiKey = process.env.EXPO_PUBLIC_API_KEY;
        const url = `https://maps.googleapis.com/maps/api/geocode/json?address=${address}&key=${apiKey}`;

        try {
            const response = await fetch(url);
            const data = await response.json();
            return {
                latitude: data.results[0].geometry.location.lat,
                longitude: data.results[0].geometry.location.lng,
                latitudeDelta: 0.0322,
                longitudeDelta: 0.0221,
            };
        } catch (error) {
            console.error('Error fetching geocode data:', error);
        }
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
                        <Pressable onLongPress={() => deleteAddress(item.id)}>
                            <Text>{item.address}</Text>
                        </Pressable>
                        <Button onPress={() => navigation.navigate('Map', { coordinates: JSON.parse(item.coordinates) })}>
                            Show on map
                        </Button>
                        <Divider />
                    </View>}
            />

            <StatusBar style="auto" />
        </View>
    );
}