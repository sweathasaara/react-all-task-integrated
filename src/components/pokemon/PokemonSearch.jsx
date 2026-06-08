const PokemonSearch = ({
  search,
  setSearch,
}) => {
  return (
    <input
      type="text"
      placeholder="Search Pokemon..."
      value={search}
      onChange={(e) =>
        setSearch(e.target.value)
      }
    />
  );
};

export default PokemonSearch;