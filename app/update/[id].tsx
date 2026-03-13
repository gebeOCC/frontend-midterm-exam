import { router, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
// Make sure to import axios!

export default function Update() {
    const { id } = useLocalSearchParams();
    const [itemName, setItemName] = useState('');
    const [quantity, setQuantity] = useState(''); // Kept as string for TextInput
    const [category, setCategory] = useState('');
    const [status, setStatus] = useState('');
    const [brandPreference, setBrandPreference] = useState('');

    // ~~~~~~~~~~~~READ~~~~~~~~~~~~
    // TODO: Implement getGroceryDetails function to fetch grocery details from the backend API
    const getGroceryDetails = async () => {
        // 1. Make an axios.get() request to fetch the specific item using the 'id' parameter
        // 2. Set the state variables with the fetched data so the form is pre-filled when it loads
    }

    useEffect(() => {
        getGroceryDetails();
    }, [id])

    // ~~~~~~~~~~~~UPDATE~~~~~~~~~~~~
    // TODO: Implement form inputs to capture the above state values
    const updateGrocery = async () => {
        // 1. Validate inputs (e.g., ensure itemName is not empty)
        // 2. Make an axios.patch() or axios.put() request to your backend server to update the item
        // 3. Use router.navigate('/') or router.back() to return to the list
    }

    // TODO: Implement loading state and error handling

    return (
        <View className="flex-1 p-6 pt-12 bg-white">
            <Text className="text-2xl font-bold mb-6 text-slate-800">Update Grocery Item</Text>

            {/* TODO: Add TextInput components below and bind them to the state variables */}
            {/* Example: 
                <Text>Item Name:</Text>
                <TextInput 
                    className="border border-slate-300 p-2 rounded mb-4"
                    value={} 
                    onChangeText={} 
                    placeholder="e.g. Jasmine Rice"
                /> 
            */}

            <TouchableOpacity
                onPress={updateGrocery}
                className="bg-blue-600 rounded-md py-3 items-center mt-6 shadow-sm"
            >
                <Text className="text-white font-bold text-lg">Update Grocery</Text>
            </TouchableOpacity>

            <TouchableOpacity
                onPress={() => router.back()}
                className="py-3 items-center mt-2"
            >
                <Text className="text-slate-500 font-medium">Cancel</Text>
            </TouchableOpacity>
        </View>
    )
}