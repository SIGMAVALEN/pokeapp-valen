export const API_BASE_URL = 'https://pokeapi.co/api/v2';
export const POKEMON_LIMIT = 20;
export const API_ENDPOINTS = {
  POKEMON_LIST: `${API_BASE_URL}/pokemon?limit=${POKEMON_LIMIT}`,
  POKEMON_DETAIL: (name) => `${API_BASE_URL}/pokemon/${name}`,
};
