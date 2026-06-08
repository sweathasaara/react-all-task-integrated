import { FiBookmark, FiEye, FiHeart, FiStar } from "react-icons/fi";
import { useMovies } from "../../context/MovieContext";

const MovieCard = ({ movie, onDetails }) => {
  const { favorites, watchlist, toggleFavorite, toggleWatchlist } = useMovies();
  const isFavorite = favorites.some((item) => item.id === movie.id);
  const isWatchlisted = watchlist.some((item) => item.id === movie.id);

  return (
    <article className="movie-card">
      <img src={movie.image} alt={movie.title} />
      <div className="movie-card-content">
        <div>
          <p className="eyebrow">{movie.category} / {movie.year}</p>
          <h3>{movie.title}</h3>
          <p>{movie.genre}</p>
        </div>
        <div className="movie-meta">
          <span><FiStar /> {movie.rating}</span>
          <span>{Number(movie.views || 0).toLocaleString()} views</span>
        </div>
        <div className="card-actions">
          <button className="icon-button" onClick={() => onDetails(movie)} title="View details"><FiEye /></button>
          <button className={isFavorite ? "icon-button active" : "icon-button"} onClick={() => toggleFavorite(movie)} title="Favorite"><FiHeart /></button>
          <button className={isWatchlisted ? "icon-button active" : "icon-button"} onClick={() => toggleWatchlist(movie)} title="Watchlist"><FiBookmark /></button>
        </div>
      </div>
    </article>
  );
};

export default MovieCard;
