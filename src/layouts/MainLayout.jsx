import { useEffect, useState } from "react";
import Sidebar from "../components/navigation/Sidebar";
import TopNavbar from "../components/navigation/TopNavbar";

const SIDEBAR_KEY = "cineflow_sidebar_collapsed";

const MainLayout = ({ children }) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => localStorage.getItem(SIDEBAR_KEY) === "true");
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem(SIDEBAR_KEY, String(sidebarCollapsed));
  }, [sidebarCollapsed]);

  return (
    <div className={`main-layout ${sidebarCollapsed ? "sidebar-collapsed" : ""} ${mobileSidebarOpen ? "sidebar-open" : ""}`}>

      <TopNavbar
        onToggleSidebar={() => setSidebarCollapsed((current) => !current)}
        onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
      />

      <Sidebar
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed((current) => !current)}
        onNavigate={() => setMobileSidebarOpen(false)}
      />

      <div className="layout-overlay" onClick={() => setMobileSidebarOpen(false)} />
      <div className="page-content">
        {children}
      </div>

    </div>
  );
};

export default MainLayout;
