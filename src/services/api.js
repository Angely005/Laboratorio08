import axios from "axios";

const API_URL = "https://pokeapi.co/api/v2/pokemon";

export const getPokemons = async (limit = 20, offset = 0) => {
  const res = await axios.get(`${API_URL}?limit=${limit}&offset=${offset}`);
  return res.data;
};

export const getPokemonDetail = async (url) => {
  const res = await axios.get(url);
  return res.data;
};
