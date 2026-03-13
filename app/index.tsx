import axios from "axios";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import Card from "./components/card";

type Order = {
    id: number;
    order_number: string;
    total_amount: number;
    status: string;
    address: string;
    tracking_code: string;
};

export default function Index() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    // TODO: Implement getOrders function to fetch orders from the backend API
    const getOrders = async () => {
        // Implementation for fetching orders from the backend API
    };

    useEffect(() => {
        getOrders();
    }, []);

    const handleEdit = (id: number) => {
        router.navigate({
            pathname: "/update/[id]",
            params: { id }
        });
    };

    // TODO: Implement delete functionality
    const handleDelete = (id: number) => {
        // Implementation for delete functionality
    };

    // TODO: Implement loading state and error handling

    return (
        <ScrollView className="flex-1 p-6 pt-12 bg-white">
            <View className="flex-row justify-between items-center mb-4">
                <Text className="text-xl">Orders List</Text>

                {/* Add Button */}
                <TouchableOpacity onPress={() => router.navigate("/create")} className="bg-blue-500 px-3 py-1">
                    <Text className="text-white">Add</Text>
                </TouchableOpacity>
            </View>

            {/* Orders List */}
            {orders.map((item) => (
                <Card key={item.id} item={item} handleEdit={handleEdit} handleDelete={handleDelete} />
            ))}
        </ScrollView>
    );
}