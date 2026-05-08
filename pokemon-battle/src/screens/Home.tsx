import React, { useState } from "react";
import { View, TextInput, Button, ScrollView } from "react-native";
import { buscarCarta } from "../api/tcgdex";
import PokemonCard from "../components/PokemonCard";

export default function Home({ navigation }: any) {
    const [nome, setNome] = useState("");
    const [carta, setCarta] = useState<any>(null);

    const handleBuscar = async () => {
        const result = await buscarCarta(nome.toLowerCase());
        setCarta(result);
    };

    return (
        <ScrollView contentContainerStyle={{ padding: 20 }}>
            <TextInput
                placeholder="Digite o nome do Pokémon"
                value={nome}
                onChangeText={setNome}
                style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
            />
            <Button title="Buscar Carta" onPress={handleBuscar} />
            {carta && <PokemonCard carta={carta} />}
            <Button title="Ir para Batalha" onPress={() => navigation.navigate("Battle")} />
        </ScrollView>
    );
}