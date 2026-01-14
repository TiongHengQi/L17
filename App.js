import React, { useState, useEffect } from 'react';
import {
    FlatList,
    StatusBar,
    Text,
    TextInput,
    View,
    Image,
    StyleSheet
} from 'react-native';

const App = () => {
    const [originalData, setOriginalData] = useState([]);
    const [myData, setMyData] = useState([]);

    useEffect(() => {
        const myUrl = "https://onlinecardappwebservice-3k0j.onrender.com/allcards";

        fetch(myUrl)
            .then((response) => response.json())
            .then((json) => {
                setOriginalData(json);
                setMyData(json);
            });
    }, []);

    const filterData = (text) => {
        if (text !== '') {
            const filtered = originalData.filter((item) =>
                item.card_name.toLowerCase().includes(text.toLowerCase())
            );
            setMyData(filtered);
        } else {
            setMyData(originalData);
        }
    };

    const renderItem = ({ item }) => (
        <View style={styles.card}>
            <Image
                source={{ uri: item.card_pic }}
                style={styles.image}
            />
            <Text style={styles.title}>{item.card_name}</Text>
        </View>
    );

    return (
        <View style={styles.container}>
            <StatusBar />

            <Text style={styles.label}>Search:</Text>
            <TextInput
                style={styles.input}
                placeholder="Type card name..."
                onChangeText={filterData}
            />

            <FlatList
                data={myData}
                renderItem={renderItem}
                keyExtractor={(item) => item.id.toString()}
            />
        </View>
    );
};

export default App;

const styles = StyleSheet.create({
    container: {
        padding: 10,
        marginTop: 30
    },
    label: {
        fontSize: 16,
        marginBottom: 5
    },
    input: {
        borderWidth: 1,
        padding: 8,
        marginBottom: 10,
        borderRadius: 5
    },
    card: {
        borderWidth: 1,
        borderRadius: 8,
        padding: 10,
        marginBottom: 10,
        alignItems: 'center'
    },
    image: {
        width: 120,
        height: 170,
        resizeMode: 'contain',
        marginBottom: 10
    },
    title: {
        fontSize: 16,
        fontWeight: 'bold',
        textAlign: 'center'
    }
});