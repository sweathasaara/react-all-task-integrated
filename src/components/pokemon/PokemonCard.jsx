const PokemonCard = ({
  pokemon,
  onSelect,
}) => {
  return (
    <div
      className="pokemon-card"
      onClick={() => onSelect(pokemon)}
    >
      <h3>
        {pokemon.name.toUpperCase()}
      </h3>
    </div>
  );
};

export default PokemonCard;