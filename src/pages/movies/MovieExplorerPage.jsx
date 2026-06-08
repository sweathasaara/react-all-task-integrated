import { useMemo, useState } from "react";
import { FiFilter, FiPlus } from "react-icons/fi";
import { Link } from "react-router-dom";
import MainLayout from "../../layouts/MainLayout";
import Modal from "../../components/common/Modal";
import MovieGrid from "../../components/movies/MovieGrid";
import { useAuth } from "../../context/AuthContext";
import { useMovies } from "../../context/MovieContext";

const MovieExplorerPage = ({ category }) => {
  const { user } = useAuth();
  const { movies } = useMovies();
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("All");
  const [sort, setSort] = useState("name");
  const [selectedMovie, setSelectedMovie] = useState(null);

  const scopedMovies = useMemo(
    () => (category ? movies.filter((movie) => movie.category === category) : movies),
    [category, movies]
  );

  const genres = ["All", ...new Set(scopedMovies.map((movie) => movie.genre))];

  const visibleMovies = useMemo(() => {
    return [...scopedMovies]
      .filter((movie) => movie.title.toLowerCase().includes(search.toLowerCase()))
      .filter((movie) => genre === "All" || movie.genre === genre)
      .sort((a, b) => {
        if (sort === "rating") return b.rating - a.rating;
        if (sort === "year") return b.year - a.year;
        return a.title.localeCompare(b.title);
      });
  }, [genre, scopedMovies, search, sort]);

  return (
    <MainLayout>
      <div className="page-heading">
        <div>
          <p className="eyebrow">Production Library</p>
          <h1>{category ? `${category} Movies` : "Movie Explorer"}</h1>
        </div>
        {user?.role === "admin" && (
          <Link className="primary-action" to="/movies/add">
            <FiPlus /> Add Movie
          </Link>
        )}
      </div>

      <section className="toolbar">
        <label>
          <span>Search</span>
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search movies" />
        </label>
        <label>
          <span><FiFilter /> Genre</span>
          <select value={genre} onChange={(event) => setGenre(event.target.value)}>
            {genres.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label>
          <span>Sort</span>
          <select value={sort} onChange={(event) => setSort(event.target.value)}>
            <option value="name">Name</option>
            <option value="rating">Rating</option>
            <option value="year">Release Year</option>
          </select>
        </label>
      </section>

      <MovieGrid movies={visibleMovies} onDetails={setSelectedMovie} />

      <Modal isOpen={Boolean(selectedMovie)} onClose={() => setSelectedMovie(null)} title={selectedMovie?.title}>
        {selectedMovie && (
          <div className="details-panel">
            <img src={selectedMovie.image} alt={selectedMovie.title} />
            <div>
              <p>{selectedMovie.description}</p>
              <dl>
                <dt>Genre</dt><dd>{selectedMovie.genre}</dd>
                <dt>Rating</dt><dd>{selectedMovie.rating}</dd>
                <dt>Release Year</dt><dd>{selectedMovie.year}</dd>
              </dl>
            </div>
          </div>
        )}
      </Modal>
    </MainLayout>
  );
};

export default MovieExplorerPage;
