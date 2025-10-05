import React, { useEffect, useState } from "react";
import { View, Text, Button } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function SettingsScreen() {
  const [limit, setLimit] = useState(20);

  useEffect(() => {
    (async () => {
      const saved = await AsyncStorage.getItem("limit");
      if (saved) setLimit(Number(saved));
    })();
  }, []);

  const changeLimit = async (newLimit) => {
    setLimit(newLimit);
    await AsyncStorage.setItem("limit", newLimit.toString());
  };

  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Text style={{ fontSize: 18, marginBottom: 10 }}>
        Pokémon por página: {limit}
      </Text>
      <Button title="10" onPress={() => changeLimit(10)} />
      <Button title="20" onPress={() => changeLimit(20)} />
      <Button title="50" onPress={() => changeLimit(50)} />
    </View>
  );
}
