import MainLayout from "../../layouts/MainLayout";
import GenreChart from "../../components/dashboard/GenreChart";
import MovieViewsChart from "../../components/dashboard/MovieViewsChart";
import { useMovies } from "../../context/MovieContext";

const MovieReportsPage = () => {
  const { movies } = useMovies();
  const topMovies = [...movies].sort((a, b) => b.views - a.views).slice(0, 5);

  return (
    <MainLayout>
      <div className="page-heading">
        <div>
          <p className="eyebrow">Analytics</p>
          <h1>Movie Reports</h1>
        </div>
      </div>
      <div className="stats-grid">
        <div className="stat-card"><h3>{movies.length}</h3><p>Total Movies</p></div>
        <div className="stat-card"><h3>{new Set(movies.map((movie) => movie.genre)).size}</h3><p>Popular Genres</p></div>
        <div className="stat-card"><h3>{movies.reduce((sum, movie) => sum + Number(movie.views || 0), 0).toLocaleString()}</h3><p>Movie Views</p></div>
      </div>
      <div className="charts-grid"><MovieViewsChart /><GenreChart /></div>
      <section className="panel">
        <h3>Top Viewed Movies</h3>
        {topMovies.map((movie) => <div className="deadline-row" key={movie.id}><span>{movie.title}</span><strong>{movie.views.toLocaleString()}</strong></div>)}
      </section>
    </MainLayout>
  );
};

export default MovieReportsPage;
