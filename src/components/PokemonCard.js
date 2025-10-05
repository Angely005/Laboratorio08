import React from "react";
import { TouchableOpacity, Text, Image, View } from "react-native";

export default function PokemonCard({ pokemon, onPress }) {
  return (
    <TouchableOpacity
      style={{ flexDirection: "row", padding: 10, borderBottomWidth: 1 }}
      onPress={onPress}
    >
      <Image
        source={{ uri: pokemon.sprites.front_default }}
        style={{ width: 60, height: 60 }}
      />
      <View style={{ marginLeft: 10 }}>
        <Text style={{ fontWeight: "bold", fontSize: 16 }}>
          {pokemon.name}
        </Text>
        <Text style={{ color: "gray" }}>{pokemon.apiUrl}</Text>
      </View>
    </TouchableOpacity>
  );
}
