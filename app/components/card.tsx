import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

type CardProps = {
    item: {
        id: number;
        order_number: string;
        total_amount: number;
        status: string;
        address: string;
        tracking_code: string;
    },
    handleEdit: (id: number) => void;
    handleDelete: (id: number) => void;
}

export default function Card({ item, handleEdit, handleDelete }: CardProps) {

    return (
        // Design the card layout using Tailwind CSS classes
        <View key={item.id} className="mb-4 border-b border-slate-300 pb-2">
            <Text>Order: {item.order_number}</Text>
            <Text>Status: {item.status}</Text>
            <Text>Amount: {item.total_amount}</Text>
            <Text>Address: {item.address}</Text>

            <View className="flex-row mt-2">
                <TouchableOpacity
                    onPress={() => handleEdit(item.id)}
                    className="bg-gray-200 px-2 py-1 mr-2"
                >
                    <Text>Edit</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={() => handleDelete(item.id)}
                    className="bg-red-200 px-2 py-1"
                >
                    <Text className="text-red-700">Delete</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}