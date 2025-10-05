import React from "react";
import { View, Text, Image } from "react-native";

export default function DetailScreen({ route }) {
  const { pokemon } = route.params;
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Image source={{ uri: pokemon.sprites.front_default }} style={{ width: 120, height: 120 }} />
      <Text style={{ fontSize: 20, fontWeight: "bold" }}>{pokemon.name}</Text>
      <Text>Altura: {pokemon.height}</Text>
      <Text>Peso: {pokemon.weight}</Text>
    </View>
  );
}
