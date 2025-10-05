import { useState, useEffect } from "react";
import { getPokemons, getPokemonDetail } from "../services/api";

export default function usePokemon(limit = 20) {
  const [pokemons, setPokemons] = useState([]);
  const [offset, setOffset] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const fetchPokemons = async (reset = false) => {
    try {
      setLoading(true);
      const data = await getPokemons(limit, reset ? 0 : offset);

      const details = await Promise.all(
        data.results.map(async (p) => {
          const detail = await getPokemonDetail(p.url);
          return { ...detail, apiUrl: p.url };
        })
      );

      setPokemons(reset ? details : [...pokemons, ...details]);
      setOffset(reset ? limit : offset + limit);
      setError(false);
    } catch (e) {
      setError(true);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchPokemons(true);
  }, [limit]);

  return {
    pokemons,
    loading,
    error,
    refreshing,
    fetchPokemons,
    setRefreshing
  };
}
