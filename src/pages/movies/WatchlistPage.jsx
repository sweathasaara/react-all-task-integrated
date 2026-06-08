import { useState } from "react";
import MainLayout from "../../layouts/MainLayout";
import Modal from "../../components/common/Modal";
import MovieGrid from "../../components/movies/MovieGrid";
import { useMovies } from "../../context/MovieContext";

const WatchlistPage = () => {
  const { watchlist } = useMovies();
  const [selectedMovie, setSelectedMovie] = useState(null);

  return (
    <MainLayout>
      <div className="page-heading">
        <div>
          <p className="eyebrow">Queued Releases</p>
          <h1>Watchlist</h1>
        </div>
      </div>
      <MovieGrid movies={watchlist} onDetails={setSelectedMovie} />
      <Modal isOpen={Boolean(selectedMovie)} onClose={() => setSelectedMovie(null)} title={selectedMovie?.title}>
        <p>{selectedMovie?.description}</p>
      </Modal>
    </MainLayout>
  );
};

export default WatchlistPage;
