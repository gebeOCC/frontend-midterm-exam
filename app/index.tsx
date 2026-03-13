import axios from 'axios';
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import Card from "./components/card";
type Groceries = {
    id: number;
    item_name: string;
    quantity: number;
    category: string;
    status: string;
    brand_preference: string | null
};

export default function Index() {
    const [groceries, setGroceries] = useState<Groceries[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    // ~~~~~~~~~~~~READ~~~~~~~~~~~~
    // TODO: Implement getGroceries function to fetch groceries from the backend API
    const getGroceries = async () => {
        // Implementation for fetching groceries from the backend API
    };

    useEffect(() => {
        getGroceries();
    }, []);

    // ~~~~~~~~~~~~DELETE~~~~~~~~~~~~
    // TODO: Implement delete functionality
    const handleDelete = (id: number) => {
        // Implementation for delete functionality
    };

    const handleEdit = (id: number) => {
        router.navigate({
            pathname: "/update/[id]",
            params: { id }
        });
    };

    // TODO: Implement loading state and error handling

    return (
        <ScrollView className="flex-1 p-6 pt-12 bg-white">
            <View className="flex-row justify-between items-center mb-4">
                <Text className="text-xl">Groceries List</Text>

                {/* Add Button */}
                <TouchableOpacity onPress={() => router.navigate("/create")} className="bg-blue-500 px-3 py-1">
                    <Text className="text-white">Add</Text>
                </TouchableOpacity>
            </View>

            {/* Groceries List */}
            {groceries.map((grocery) => (
                <Card key={grocery.id} grocery={grocery} handleEdit={handleEdit} handleDelete={handleDelete} />
            ))}
        </ScrollView>
    );
}