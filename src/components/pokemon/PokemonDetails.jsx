const PokemonDetails = ({
  pokemon,
}) => {
  if (!pokemon) return null;

  return (
    <div>

      <img
        src={
          pokemon.sprites.front_default
        }
        alt={pokemon.name}
      />

      <h2>
        {pokemon.name.toUpperCase()}
      </h2>

      <p>
        Height : {pokemon.height}
      </p>

      <p>
        Weight : {pokemon.weight}
      </p>

    </div>
  );
};

export default PokemonDetails;