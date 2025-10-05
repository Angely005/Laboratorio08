import React from "react";
import { View, ActivityIndicator, Text } from "react-native";

export default function Loader({ text = "Cargando...", size = "large", color = "blue" }) {
  return (
    <View style={{ alignItems: "center", marginVertical: 20 }}>
      <ActivityIndicator size={size} color={color} />
      <Text style={{ marginTop: 8, color: "#555" }}>{text}</Text>
    </View>
  );
}
