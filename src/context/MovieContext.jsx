import { createContext, useContext, useEffect, useMemo, useState } from "react";

import tamilMovies from "../data/tamilMovies";
import englishMovies from "../data/englishMovies";

const MovieContext = createContext();
const MOVIES_KEY = "cineflow_movies";
const FAVORITES_KEY = "cineflow_favorites";
const WATCHLIST_KEY = "cineflow_watchlist";

const readStorage = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch {
    return fallback;
  }
};

const syncSeedMovies = (storedMovies, seedMovies) => {
  const seedById = new Map(seedMovies.map((movie) => [movie.id, movie]));
  const storedSeedIds = new Set(storedMovies.map((movie) => movie.id));
  const updatedStoredMovies = storedMovies.map((movie) =>
    seedById.has(movie.id) ? { ...movie, ...seedById.get(movie.id) } : movie
  );
  const missingSeedMovies = seedMovies.filter((movie) => !storedSeedIds.has(movie.id));

  return [...updatedStoredMovies, ...missingSeedMovies];
};

export const MovieProvider = ({ children }) => {

  const seedMovies = useMemo(() => [...tamilMovies, ...englishMovies], []);
  const [movies, setMovies] = useState(() => syncSeedMovies(readStorage(MOVIES_KEY, seedMovies), seedMovies));
  const [favorites, setFavorites] = useState(() => readStorage(FAVORITES_KEY, []));
  const [watchlist, setWatchlist] = useState(() => readStorage(WATCHLIST_KEY, []));

  useEffect(() => localStorage.setItem(MOVIES_KEY, JSON.stringify(movies)), [movies]);
  useEffect(() => localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites)), [favorites]);
  useEffect(() => localStorage.setItem(WATCHLIST_KEY, JSON.stringify(watchlist)), [watchlist]);

  const addMovie = (movie) => {
    setMovies((current) => [
      ...current,
      {
        ...movie,
        id: `custom-${Date.now()}`,
        category: movie.category || "Custom",
        views: Number(movie.views || 0),
        rating: Number(movie.rating),
        year: Number(movie.year),
      },
    ]);
  };

  const toggleFavorite = (movie) => {
    setFavorites((current) =>
      current.some((item) => item.id === movie.id)
        ? current.filter((item) => item.id !== movie.id)
        : [...current, movie]
    );
  };

  const toggleWatchlist = (movie) => {
    setWatchlist((current) =>
      current.some((item) => item.id === movie.id)
        ? current.filter((item) => item.id !== movie.id)
        : [...current, movie]
    );
  };

  return (
    <MovieContext.Provider
      value={{
        movies,
        addMovie,
        favorites,
        watchlist,
        toggleFavorite,
        toggleWatchlist,
        addFavorite: toggleFavorite,
        addWatchlist: toggleWatchlist
      }}
    >
      {children}
    </MovieContext.Provider>
  );
};

export const useMovies = () => {
  return useContext(MovieContext);
};
