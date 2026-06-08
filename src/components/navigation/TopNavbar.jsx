import { FiBell, FiMenu, FiSearch, FiSidebar } from "react-icons/fi";
import Breadcrumb from "./Breadcrumb";
import ProfileDropdown from "./ProfileDropdown";
import ThemeToggle from "../common/ThemeToggle";

const TopNavbar = ({ onToggleSidebar, onOpenMobileSidebar }) => {
  return (
    <header className="top-navbar">
      <div className="navbar-left">
        <button title="Open navigation" className="icon-button mobile-menu-button" onClick={onOpenMobileSidebar}>
          <FiMenu />
        </button>
        <button title="Collapse sidebar" className="icon-button desktop-menu-button" onClick={onToggleSidebar}>
          <FiSidebar />
        </button>
      </div>

      <div className="nav-context">
        <Breadcrumb />
      </div>

      <label className="global-search">
        <FiSearch />
        <input className="nav-search" placeholder="Search Movies, Users, Tasks" />
      </label>

      <div className="navbar-actions">
        <button title="Notifications" className="icon-button">
          <FiBell />
        </button>
        <ThemeToggle />
        <ProfileDropdown />
      </div>
    </header>
  );
};

export default TopNavbar;
