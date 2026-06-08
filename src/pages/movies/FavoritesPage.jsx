import { useState } from "react";
import MainLayout from "../../layouts/MainLayout";
import Modal from "../../components/common/Modal";
import MovieGrid from "../../components/movies/MovieGrid";
import { useMovies } from "../../context/MovieContext";

const FavoritesPage = () => {
  const { favorites } = useMovies();
  const [selectedMovie, setSelectedMovie] = useState(null);

  return (
    <MainLayout>
      <div className="page-heading">
        <div>
          <p className="eyebrow">Personal Collection</p>
          <h1>Favorites</h1>
        </div>
      </div>
      <MovieGrid movies={favorites} onDetails={setSelectedMovie} />
      <Modal isOpen={Boolean(selectedMovie)} onClose={() => setSelectedMovie(null)} title={selectedMovie?.title}>
        <p>{selectedMovie?.description}</p>
      </Modal>
    </MainLayout>
  );
};

export default FavoritesPage;
