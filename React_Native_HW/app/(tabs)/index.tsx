import React, { useEffect, useState } from "react";
import {
    View,
    Text,
    FlatList,
    Button,
    Image,
    Alert,
    StyleSheet
} from "react-native";
import axios from "axios";
import { router } from "expo-router";

type Category = {
    id: number;
    name: string;
    image: string;
};

export default function CategoriesScreen() {

    const [categories, setCategories] = useState<Category[]>([]);

    const loadCategories = async (): Promise<void> => {
        try {
            const response = await axios.get("http://10.0.2.2:5000/api/categories");
            setCategories(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        loadCategories();
    }, []);

    const deleteCategory = async (id: number): Promise<void> => {
        try {
            await axios.delete(`http://10.0.2.2:5000/api/categories/${id}`);
            loadCategories();
        } catch (error) {
            console.log(error);
        }
    };

    const confirmDelete = (id: number): void => {
        Alert.alert(
            "Видалення",
            "Ви впевнені що хочете видалити категорію?",
            [
                {
                    text: "Ні",
                    style: "cancel"
                },
                {
                    text: "Так",
                    onPress: () => deleteCategory(id)
                }
            ]
        );
    };

    const renderItem = ({ item }: { item: Category }) => (
        <View style={styles.card}>

            <Image
                source={{ uri: item.image }}
                style={styles.image}
            />

            <Text style={styles.title}>{item.name}</Text>

            <Button
                title="Редагувати"
                onPress={() =>
                    router.push({
                        pathname: "/categories/edit",
                        params: {
                            id: item.id.toString(),
                            name: item.name,
                            image: item.image
                        }
                    })
                }
            />

            <Button
                title="Видалити"
                onPress={() => confirmDelete(item.id)}
            />

        </View>
    );

    return (
        <FlatList
            data={categories}
            keyExtractor={(item) => item.id.toString()}
            renderItem={renderItem}
        />
    );
}

const styles = StyleSheet.create({
    card: {
        padding: 15,
        margin: 10,
        backgroundColor: "#fff",
        borderRadius: 10
    },
    image: {
        width: 80,
        height: 80,
        marginBottom: 10
    },
    title: {
        fontSize: 18,
        marginBottom: 10
    }
});