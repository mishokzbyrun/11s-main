import React, { useState } from "react";
import { View, TextInput, Button, Image } from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import axios from "axios";

export default function EditCategoryScreen() {

    const { id, name, image } = useLocalSearchParams();

    const [categoryName, setCategoryName] = useState(name as string);
    const [newImage, setNewImage] = useState(null);

    const updateCategory = async () => {

        const formData = new FormData();

        formData.append("name", categoryName);

        if (newImage !== null) {
            formData.append("image", {
                uri: newImage,
                type: "image/jpeg",
                name: "photo.jpg"
            } as any);
        }

        await axios.put(
            `http://10.0.2.2:5000/api/categories/${id}`,
            formData,
            {
                headers: {
                    "Content-Type": "multipart/form-data"
                }
            }
        );

        router.back();
    };

    return (
        <View style={{ padding: 20 }}>

            <TextInput
                value={categoryName}
                onChangeText={setCategoryName}
                style={{ borderWidth: 1, padding: 10, marginBottom: 20 }}
            />

            <Image
                source={{ uri: image as string }}
                style={{ width: 150, height: 150, marginBottom: 20 }}
            />

            <Button
                title="Оновити"
                onPress={updateCategory}
            />

        </View>
    );
}