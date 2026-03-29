import * as SQLite from 'expo-sqlite';
import { StatusBar } from 'expo-status-bar';
import { Text, Button, TextInput, Divider } from 'react-native-paper';
import { FlatList, View } from 'react-native';
import { useState, useEffect } from 'react';

const db = SQLite.openDatabaseSync('myplacesdb');

export default function MyPlaces({ navigation }) {

    const [places, setPlaces] = useState([]);
    const [address, setAddress] = useState('');
    const defaultCoordinates = {
        latitude: 60.200692,
        longitude: 24.934302,
        latitudeDelta: 0.0322,
        longitudeDelta: 0.0221,
    };
    const [coordinates, setCoordinates] = useState(defaultCoordinates);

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
        await getCoordinates();
        try {
            await db.runAsync('INSERT INTO myplaces (address, coordinates) VALUES (?, ?)', address, coordinates);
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
        console.log(places);
        console.log(coordinates);
    };

    const deleteItem = async (id) => {
        try {
            await db.runAsync('DELETE FROM shoppinglist WHERE id=?', id); // tässä on oltava async, koska muuten ei odoteta, että tietokanta on valmis ennen kuin päivitetään lista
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
            setCoordinates(prev => ({
                ...prev,
                latitude: data.results[0].geometry.location.lat,
                longitude: data.results[0].geometry.location.lng,
            }))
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
                        <Text>{item.address}</Text>
                        <Button onPress={() => navigation.navigate('Map', item.coordinates)}>
                            Show on map
                        </Button>
                        <Divider />
                    </View>}
            />

            <StatusBar style="auto" />
        </View>
    );
}