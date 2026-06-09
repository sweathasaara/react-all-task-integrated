import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useEffect } from "react";
import { FiBarChart2, FiChevronDown, FiChevronLeft, FiChevronRight, FiFilm, FiGrid, FiSettings, FiStar, FiUsers } from "react-icons/fi";
import { useAuth } from "../../context/AuthContext";

const OPEN_MENUS_KEY = "cineflow_sidebar_menus";

const Sidebar = ({ collapsed, onToggle, onNavigate }) => {
  const { user } = useAuth();
  const [openMenus, setOpenMenus] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(OPEN_MENUS_KEY)) || {
  movies: true,
  language: true,
  pokemon: true,
  tasks: true,
  subscribers: user?.role === "admin",
  analytics: user?.role === "admin",
};
    } catch {
      return {
  movies: true,
  language: true,
  pokemon: true,
  tasks: true,
  subscribers: user?.role === "admin",
  analytics: user?.role === "admin",
};
    }
  });

  useEffect(() => {
    localStorage.setItem(OPEN_MENUS_KEY, JSON.stringify(openMenus));
  }, [openMenus]);

  const toggleMenu = (key) => {
    setOpenMenus((current) => ({ ...current, [key]: !current[key] }));
  };

  const navClass = ({ isActive }) => (isActive ? "nav-link active" : "nav-link");

  return (
    <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>
      <div className="brand-mark">
        <span>CF</span>
        <h2>CineFlow</h2>
        <button title="Collapse navigation" className="icon-button collapse-button" onClick={onToggle}>
          {collapsed ? <FiChevronRight /> : <FiChevronLeft />}
        </button>
      </div>

      <nav>
        {user?.role === "admin" && (
          <NavLink className={navClass} to="/dashboard" onClick={onNavigate} title="Dashboard">
            <FiGrid /> <span>Dashboard</span>
          </NavLink>
        )}

       <button
  className="menu-toggle"
  onClick={() => toggleMenu("movies")}
  title="Movies"
>
  <FiFilm />
  <span>Movies</span>
  <FiChevronDown />
</button>

{openMenus.movies && (
  <div className="submenu">

    <NavLink
      className={navClass}
      to="/movies"
      onClick={onNavigate}
    >
      All Movies
    </NavLink>

    <button
      className="menu-toggle"
      onClick={() => toggleMenu("language")}
    >
      <span>Language</span>
      <FiChevronDown />
    </button>

    {openMenus.language && (
      <div className="submenu">
        <NavLink
          className={navClass}
          to="/movies/tamil"
          onClick={onNavigate}
        >
          Tamil Movies
        </NavLink>

        <NavLink
          className={navClass}
          to="/movies/english"
          onClick={onNavigate}
        >
          English Movies
        </NavLink>
      </div>
    )}

    <button
      className="menu-toggle"
      onClick={() => toggleMenu("pokemon")}
    >
      <span>Pokemon</span>
      <FiChevronDown />
    </button>

    {openMenus.pokemon && (
      <div className="submenu">
        <NavLink
          className={navClass}
          to="/movies/pokemon"
          onClick={onNavigate}
        >
          Pokemon Collection
        </NavLink>
      </div>
    )}

    <NavLink
      className={navClass}
      to="/favorites"
      onClick={onNavigate}
    >
      Favorites
    </NavLink>

    <NavLink
      className={navClass}
      to="/watchlist"
      onClick={onNavigate}
    >
      Watchlist
    </NavLink>

    {user?.role === "admin" && (
      <NavLink
        className={navClass}
        to="/movies/add"
        onClick={onNavigate}
      >
        Add Movie
      </NavLink>
    )}

  </div>
)}

        {user?.role === "admin" && (
          <>
            <button className="menu-toggle" onClick={() => toggleMenu("tasks")} title="Tasks">
              <FiStar /> <span>Tasks</span> <FiChevronDown />
            </button>
            {openMenus.tasks && (
              <div className="submenu">
                <NavLink className={navClass} to="/tasks" onClick={onNavigate}>Task Board</NavLink>
                <NavLink className={navClass} to="/tasks/assigned" onClick={onNavigate}>Assigned Tasks</NavLink>
                <NavLink className={navClass} to="/tasks/completed" onClick={onNavigate}>Completed Tasks</NavLink>
              </div>
            )}
          </>
        )}

        {user?.role === "admin" && (
          <>
            <button className="menu-toggle" onClick={() => toggleMenu("subscribers")} title="Subscribers">
              <FiUsers /> <span>Subscribers</span> <FiChevronDown />
            </button>
            {openMenus.subscribers && (
              <div className="submenu">
                <NavLink className={navClass} to="/subscribers" onClick={onNavigate}>All Subscribers</NavLink>
                <NavLink className={navClass} to="/subscribers/premium" onClick={onNavigate}>Premium Subscribers</NavLink>
                <NavLink className={navClass} to="/subscribers/activity" onClick={onNavigate}>Activity Logs</NavLink>
              </div>
            )}

            <button className="menu-toggle" onClick={() => toggleMenu("analytics")} title="Analytics">
              <FiBarChart2 /> <span>Analytics</span> <FiChevronDown />
            </button>
            {openMenus.analytics && (
              <div className="submenu">
                <NavLink className={navClass} to="/analytics/movies" onClick={onNavigate}>Movie Reports</NavLink>
                <NavLink className={navClass} to="/analytics/subscribers" onClick={onNavigate}>Subscriber Reports</NavLink>
                <NavLink className={navClass} to="/analytics/watchlist" onClick={onNavigate}>Watchlist Reports</NavLink>
              </div>
            )}
          </>
        )}

        <NavLink className={navClass} to="/settings" onClick={onNavigate} title="Settings">
          <FiSettings /> <span>Settings</span>
        </NavLink>
        <NavLink className={navClass} to="/profile" onClick={onNavigate} title="Profile">
          <FiUsers /> <span>Profile</span>
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;
