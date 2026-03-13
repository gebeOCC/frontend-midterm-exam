import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

type CardProps = {
    grocery: {
        id: number;
        item_name: string;
        quantity: number;
        category: string;
        status: string;
        brand_preference: string | null
    },
    handleEdit: (id: number) => void;
    handleDelete: (id: number) => void;
}

export default function Card({ grocery, handleEdit, handleDelete }: CardProps) {

    return (
        // Design the card layout using Tailwind CSS classes
        <View key={grocery.id} className="mb-4 border-b border-slate-300 pb-2">

            {/* TODO */}
            {/* Dislay the data */}
            <Text>Item: </Text>
            <Text>Quantity: </Text>
            <Text>Category: </Text>
            <Text>Status: </Text>
            <Text>Brand: </Text>

            <View className="flex-row mt-2">
                <TouchableOpacity
                    onPress={() => handleEdit(grocery.id)}
                    className="bg-gray-200 px-2 py-1 mr-2"
                >
                    <Text>Edit</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={() => handleDelete(grocery.id)}
                    className="bg-red-200 px-2 py-1"
                >
                    <Text className="text-red-700">Delete</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}