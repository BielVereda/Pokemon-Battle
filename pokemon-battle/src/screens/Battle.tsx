import React, { useState } from "react";
import { View, Button } from "react-native";
import PokemonCard from "../components/PokemonCard";

export default function Battle() {
    const [pokemon1, setPokemon1] = useState<any>(null);
    const [pokemon2, setPokemon2] = useState<any>(null);

    // depois vamos implementar lógica de batalha
    return (
        <View style={{ flex: 1, justifyContent: "space-around", alignItems: "center" }}>
            {pokemon1 && <PokemonCard carta={pokemon1} />}
            {pokemon2 && <PokemonCard carta={pokemon2} />}
            <Button title="Atacar" onPress={() => console.log("Ataque!")} />
        </View>
    );
}