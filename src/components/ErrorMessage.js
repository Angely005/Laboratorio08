import React from "react";
import { View, Text, Button } from "react-native";

export default function ErrorMessage({ onRetry }) {
  return (
    <View style={{ alignItems: "center", margin: 20 }}>
      <Text style={{ marginBottom: 10 }}>Error al cargar datos.</Text>
      <Button title="Reintentar" onPress={onRetry} />
    </View>
  );
}
