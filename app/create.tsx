import { router } from 'expo-router';
import React, { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

export default function Create() {
    const [itemName, setItemName] = useState('');
    const [quantity, setQuantity] = useState('1');
    const [category, setCategory] = useState('pantry');
    const [status, setStatus] = useState('needed');
    const [brandPreference, setBrandPreference] = useState('');

    // ~~~~~~~~~~~~CREATE~~~~~~~~~~~~
    // TODO: Implement form inputs (TextInput) to capture the above state values
    const save = async () => {
        // Logic to create a new grocery item using the state values
        // 1. Validate inputs (e.g., ensure itemName is not empty)
        // 2. Make an axios.post() request to your backend server
        // 3. Empty the states if it's success
    }

    return (
        <View className="flex-1 p-6 pt-12 bg-white">
            <Text className="text-2xl font-bold mb-6 text-slate-800">Add Grocery Item</Text>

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
                onPress={save}
                className="bg-blue-600 rounded-md py-3 items-center mt-6 shadow-sm"
            >
                <Text className="text-white font-bold text-lg">Save Grocery</Text>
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