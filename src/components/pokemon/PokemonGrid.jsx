import PokemonCard from "./PokemonCard";

const PokemonGrid = ({
  pokemons,
  onSelect,
}) => {
  return (
    <div className="pokemon-grid">
      {pokemons.map((pokemon) => (
        <PokemonCard
          key={pokemon.name}
          pokemon={pokemon}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
};

export default PokemonGrid;