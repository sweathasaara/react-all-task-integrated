const BASE_URL = "https://pokeapi.co/api/v2/pokemon";

export const getPokemons = async () => {
  const response = await fetch(
    `${BASE_URL}?limit=150`
  );

  if (!response.ok) {
    throw new Error("Unable to load Pokemon collection");
  }

  return response.json();
};

export const getPokemonDetails = async (
  pokemonName
) => {
  const response = await fetch(
    `${BASE_URL}/${pokemonName}`
  );

  if (!response.ok) {
    throw new Error("Unable to load Pokemon details");
  }

  return response.json();
};
