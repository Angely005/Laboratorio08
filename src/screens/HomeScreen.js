import React, { useState, useEffect } from "react";
import { View, Text, FlatList, TextInput } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useIsFocused } from "@react-navigation/native";
import usePokemon from "../hooks/usePokemon";
import PokemonCard from "../components/PokemonCard";
import ErrorMessage from "../components/ErrorMessage";
import Loader from "../components/Loader"; 

export default function HomeScreen({ navigation }) {
  const [limit, setLimit] = useState(20);
  const [search, setSearch] = useState("");
  const isFocused = useIsFocused();

  useEffect(() => {
    if (isFocused) {
      (async () => {
        const saved = await AsyncStorage.getItem("limit");
        if (saved) setLimit(Number(saved));
      })();
    }
  }, [isFocused]);

  const { pokemons, loading, error, refreshing, fetchPokemons, setRefreshing } = usePokemon(limit);

  const filtered = pokemons.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading && pokemons.length === 0) {
    return <Loader text="Cargando Pokédex..." size="large" color="blue" />;
  }

  return (
    <View style={{ flex: 1, padding: 10 }}>
      <TextInput
        placeholder="Buscar Pokémon"
        value={search}
        onChangeText={setSearch}
        style={{ borderWidth: 1, padding: 8, marginBottom: 10 }}
      />

      {error ? (
        <ErrorMessage onRetry={() => fetchPokemons(true)} />
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <PokemonCard
              pokemon={item}
              onPress={() => navigation.navigate("DetallePokemon", { pokemon: item })}
            />
          )}
          ListFooterComponent={() =>
            loading && pokemons.length > 0 && (
              <Loader text="Cargando más Pokémon..." size="small" color="orange" />
            )
          }

          refreshing={refreshing}
          onRefresh={() => {
            setRefreshing(true);
            fetchPokemons(true);
          }}
          onEndReached={() => fetchPokemons()}
          onEndReachedThreshold={0.5}

          
          initialNumToRender={10}
          getItemLayout={(data, index) => ({
            length: 80,
            offset: 80 * index,
            index,
          })}
          removeClippedSubviews={true}
          windowSize={10}
        />
      )}

      <Text style={{ textAlign: "center", marginVertical: 10 }}>
        Total cargados: {filtered.length}
      </Text>
    </View>
  );
}
