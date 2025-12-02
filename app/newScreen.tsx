// newScreen.tsx


import React, { useEffect, useState } from 'react';
import { FlatList, ListRenderItem, StyleSheet, Text, View } from 'react-native';

const API_URL = 'http://localhost:3000/Products';

interface Product {
    id: number;
    Name: string;
    Category: string;
    Price: number;
}

export default function NewScreen() {
    const [products, setProducts] = useState<Product[]>([]);

    const fetchProducts = async () => {
        try {
            const response = await fetch(API_URL);
            const data: Product[] = await response.json();
            setProducts(data);
        }
        catch (error) {
            console.error('Error fetching products:', error);
        }
    };
    useEffect(() => {
        fetchProducts();
    }, []);

    const renderItem: ListRenderItem<Product> = ({ item }) => (
        <View>
            <Text style={styles.text}>
                {item.Name}
            </Text>
        </View>
    );

    return (
        <View>
            <Text>Product List</Text>
            <FlatList
                data={products}
                renderItem={renderItem}
                keyExtractor={(item) => item.id.toString()}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    text : {
        fontSize: 20,
        fontWeight: 'bold',
        color: "black"
    },
})