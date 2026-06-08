import { useEffect, useMemo, useState } from "react";
import MainLayout from "../../layouts/MainLayout";
import Modal from "../../components/common/Modal";
import { getPokemonDetails, getPokemons } from "../../services/pokemonService";

const pageSize = 18;

const PokemonExplorerPage = () => {
  const [pokemons, setPokemons] = useState([]);
  const [search, setSearch] = useState("");
  const [type, setType] = useState("All");
  const [page, setPage] = useState(1);
  const [selectedPokemon, setSelectedPokemon] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPokemons = async () => {
      try {
        const data = await getPokemons();
        const detailed = await Promise.all(data.results.map((pokemon) => getPokemonDetails(pokemon.name)));
        setPokemons(detailed);
      } catch (apiError) {
        setError(apiError.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPokemons();
  }, []);

  const types = ["All", ...new Set(pokemons.flatMap((pokemon) => pokemon.types.map((item) => item.type.name)))];
  const filteredPokemons = useMemo(
    () =>
      pokemons
        .filter((pokemon) => pokemon.name.toLowerCase().includes(search.toLowerCase()))
        .filter((pokemon) => type === "All" || pokemon.types.some((item) => item.type.name === type)),
    [pokemons, search, type]
  );
  const pages = Math.max(1, Math.ceil(filteredPokemons.length / pageSize));
  const pagedPokemons = filteredPokemons.slice((page - 1) * pageSize, page * pageSize);

  return (
    <MainLayout>
      <div className="page-heading">
        <div>
          <p className="eyebrow">Movie Category</p>
          <h1>Pokemon Collection</h1>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card"><h3>{pokemons.length}</h3><p>Total Pokemon</p></div>
        <div className="stat-card"><h3>{types.length - 1}</h3><p>Types</p></div>
        <div className="stat-card"><h3>{filteredPokemons.length}</h3><p>Filtered Cards</p></div>
      </div>

      <section className="toolbar">
        <label><span>Search Pokemon</span><input value={search} onChange={(event) => { setSearch(event.target.value); setPage(1); }} /></label>
        <label><span>Filter Pokemon</span><select value={type} onChange={(event) => { setType(event.target.value); setPage(1); }}>{types.map((item) => <option key={item}>{item}</option>)}</select></label>
      </section>

      {loading && <section className="panel">Loading Pokemon collection...</section>}
      {error && <section className="panel form-error">{error}</section>}

      <div className="pokemon-grid">
        {pagedPokemons.map((pokemon) => (
          <button className="pokemon-card" key={pokemon.id} onClick={() => setSelectedPokemon(pokemon)}>
            <img src={pokemon.sprites.other["official-artwork"].front_default || pokemon.sprites.front_default} alt={pokemon.name} />
            <h3>{pokemon.name}</h3>
            <p>{pokemon.types.map((item) => item.type.name).join(" / ")}</p>
          </button>
        ))}
      </div>

      {!loading && (
        <div className="pagination">
          <button disabled={page === 1} onClick={() => setPage((current) => current - 1)}>Prev</button>
          <span>Page {page} of {pages}</span>
          <button disabled={page === pages} onClick={() => setPage((current) => current + 1)}>Next</button>
        </div>
      )}

      <Modal isOpen={Boolean(selectedPokemon)} onClose={() => setSelectedPokemon(null)} title={selectedPokemon?.name}>
        {selectedPokemon && (
          <div className="details-panel pokemon-detail">
            <img src={selectedPokemon.sprites.other["official-artwork"].front_default || selectedPokemon.sprites.front_default} alt={selectedPokemon.name} />
            <div>
              <dl>
                <dt>Height</dt><dd>{selectedPokemon.height}</dd>
                <dt>Weight</dt><dd>{selectedPokemon.weight}</dd>
                <dt>Types</dt><dd>{selectedPokemon.types.map((item) => item.type.name).join(", ")}</dd>
                <dt>Abilities</dt><dd>{selectedPokemon.abilities.map((item) => item.ability.name).join(", ")}</dd>
              </dl>
              <div className="stat-bars">
                {selectedPokemon.stats.map((stat) => (
                  <div key={stat.stat.name}>
                    <span>{stat.stat.name}</span>
                    <meter min="0" max="160" value={stat.base_stat} />
                    <strong>{stat.base_stat}</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </MainLayout>
  );
};

export default PokemonExplorerPage;
