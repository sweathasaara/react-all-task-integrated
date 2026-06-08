import MainLayout from "../../layouts/MainLayout";
import WatchlistChart from "../../components/dashboard/WatchlistChart";
import { useMovies } from "../../context/MovieContext";

const WatchlistReportsPage = () => {
  const { watchlist, favorites } = useMovies();

  return (
    <MainLayout>
      <div className="page-heading">
        <div>
          <p className="eyebrow">Analytics</p>
          <h1>Watchlist Reports</h1>
        </div>
      </div>
      <div className="stats-grid">
        <div className="stat-card"><h3>{watchlist.length}</h3><p>Most Added Movies</p></div>
        <div className="stat-card"><h3>{favorites.length}</h3><p>Favorites Statistics</p></div>
      </div>
      <div className="charts-grid"><WatchlistChart /></div>
      <section className="panel">
        <h3>Current Watchlist</h3>
        {watchlist.map((movie) => <div className="deadline-row" key={movie.id}><span>{movie.title}</span><strong>{movie.genre}</strong></div>)}
      </section>
    </MainLayout>
  );
};

export default WatchlistReportsPage;
