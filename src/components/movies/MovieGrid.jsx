import EmptyState from "../common/EmptyState";
import MovieCard from "./MovieCard";

const MovieGrid = ({ movies, onDetails }) => {
  if (!movies.length) {
    return <EmptyState title="No movies found" message="Try a different search, genre, or sort combination." />;
  }

  return (
    <div className="movie-grid">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} onDetails={onDetails} />
      ))}
    </div>
  );
};

export default MovieGrid;
