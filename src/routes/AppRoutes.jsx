import { BrowserRouter, Routes, Route } from "react-router-dom";

import LoginPage from "../pages/auth/LoginPage";
import RegisterPage from "../pages/auth/RegisterPage";

import DashboardPage from "../pages/dashboard/DashboardPage";

import MovieExplorerPage from "../pages/movies/MovieExplorerPage";
import TamilMoviesPage from "../pages/movies/TamilMoviesPage";
import EnglishMoviesPage from "../pages/movies/EnglishMoviesPage";
import FavoritesPage from "../pages/movies/FavoritesPage";
import WatchlistPage from "../pages/movies/WatchlistPage";
import PokemonExplorerPage from "../pages/movies/PokemonExplorerPage";
import PokemonCollectionPage from "../pages/movies/PokemonCollectionPage";
import AddMoviePage from "../pages/movies/AddMoviePage";

import SubscriberManagementPage from "../pages/subscribers/SubscriberManagementPage";
import PremiumSubscribersPage from "../pages/subscribers/PremiumSubscribersPage";
import ActivityLogsPage from "../pages/subscribers/ActivityLogsPage";

import TaskBoardPage from "../pages/tasks/TaskBoardPage";

import SettingsPage from "../pages/settings/SettingsPage";
import ProfilePage from "../pages/profile/ProfilePage";

import MovieReportsPage from "../pages/analytics/MovieReportsPage";
import SubscriberReportsPage from "../pages/analytics/SubscriberReportsPage";
import WatchlistReportsPage from "../pages/analytics/WatchlistReportsPage";

import ProtectedRoute from "./ProtectedRoute";
import NotFoundPage from "../pages/error/NotFoundPage";

const AppRoutes = () => {
  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<LoginPage />}
        />

        <Route
          path="/register"
          element={<RegisterPage />}
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute roles={["admin"]}>
              <DashboardPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/movies"
          element={
            <ProtectedRoute>
              <MovieExplorerPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/movies/tamil"
          element={
            <ProtectedRoute>
              <TamilMoviesPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/movies/english"
          element={
            <ProtectedRoute>
              <EnglishMoviesPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/movies/add"
          element={
            <ProtectedRoute roles={["admin"]}>
              <AddMoviePage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/favorites"
          element={
            <ProtectedRoute>
              <FavoritesPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/watchlist"
          element={
            <ProtectedRoute>
              <WatchlistPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/pokemon"
          element={
            <ProtectedRoute>
              <PokemonExplorerPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/movies/pokemon"
          element={
            <ProtectedRoute>
              <PokemonExplorerPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/pokemon-movies"
          element={
            <ProtectedRoute>
              <PokemonCollectionPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/subscribers"
          element={
            <ProtectedRoute roles={["admin"]}>
              <SubscriberManagementPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/premium-subscribers"
          element={
            <ProtectedRoute roles={["admin"]}>
              <PremiumSubscribersPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/subscribers/premium"
          element={
            <ProtectedRoute roles={["admin"]}>
              <PremiumSubscribersPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/activity-logs"
          element={
            <ProtectedRoute roles={["admin"]}>
              <ActivityLogsPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/subscribers/activity"
          element={
            <ProtectedRoute roles={["admin"]}>
              <ActivityLogsPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/tasks"
          element={
            <ProtectedRoute roles={["admin"]}>
              <TaskBoardPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/tasks/assigned"
          element={
            <ProtectedRoute roles={["admin"]}>
              <TaskBoardPage initialFilter="assigned" />
            </ProtectedRoute>
          }
        />

        <Route
          path="/tasks/completed"
          element={
            <ProtectedRoute roles={["admin"]}>
              <TaskBoardPage initialFilter="completed" />
            </ProtectedRoute>
          }
        />

        <Route
          path="/analytics"
          element={
            <ProtectedRoute roles={["admin"]}>
              <MovieReportsPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/movie-reports"
          element={
            <ProtectedRoute roles={["admin"]}>
              <MovieReportsPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/analytics/movies"
          element={
            <ProtectedRoute roles={["admin"]}>
              <MovieReportsPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/subscriber-reports"
          element={
            <ProtectedRoute roles={["admin"]}>
              <SubscriberReportsPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/analytics/subscribers"
          element={
            <ProtectedRoute roles={["admin"]}>
              <SubscriberReportsPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/watchlist-reports"
          element={
            <ProtectedRoute roles={["admin"]}>
              <WatchlistReportsPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/analytics/watchlist"
          element={
            <ProtectedRoute roles={["admin"]}>
              <WatchlistReportsPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/settings"
          element={
            <ProtectedRoute>
              <SettingsPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <ProfilePage />
            </ProtectedRoute>
          }
        />

        <Route
          path="*"
          element={<NotFoundPage />}
        />

      </Routes>

    </BrowserRouter>
  );
};

export default AppRoutes;
