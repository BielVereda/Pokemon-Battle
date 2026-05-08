import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import { useThemeContext } from "../context/ThemeContext";

interface PokemonCardProps {
    carta: any;
}

export default function PokemonCard({ carta }: PokemonCardProps) {
    const { isDark } = useThemeContext();

    if (!carta) return null;

    return (
        <View
            style={[
                styles.card,
                { backgroundColor: isDark ? "#1f2937" : "#fff", borderColor: isDark ? "#444" : "#ccc" },
            ]}
        >
            <Text style={[styles.name, { color: isDark ? "#fff" : "#000" }]}>{carta.name}</Text>
            <Image source={{ uri: carta.image }} style={styles.image} />
            <Text style={[styles.info, { color: isDark ? "#ddd" : "#333" }]}>
                HP: {carta.hp}
            </Text>
            {carta.attacks && carta.attacks.map((atk: any, idx: number) => (
                <Text key={idx} style={[styles.info, { color: isDark ? "#ddd" : "#333" }]}>
                    {atk.name} - {atk.damage}
                </Text>
            ))}
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        width: "85%",
        borderRadius: 16,
        padding: 20,
        marginVertical: 10,
        alignItems: "center",
        borderWidth: 1.5,
        elevation: 4,
        shadowColor: "#000",
        shadowOpacity: 0.15,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 6,
        alignSelf: "center",
    },
    name: { fontSize: 20, fontWeight: "bold", marginBottom: 8 },
    image: { width: 120, height: 120, resizeMode: "contain", marginBottom: 12 },
    info: { fontSize: 14 },
});