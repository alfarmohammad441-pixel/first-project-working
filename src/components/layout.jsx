import { useEffect, useState } from "react";
import Sidebar from "./sidebar";
import Navbar from "./navbar";

import "./layout.css";
import { Outlet } from "react-router-dom";

const Layout = () => {
  const [DarkPage, setDarkPage] = useState(
    () => localStorage.getItem("page-theme") === "dark"
  );
  const [isSidebarOpen, setIsSidebarOpen] = useState(
    () => window.matchMedia("(min-width: 901px)").matches
  );

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 901px)");
    const handleViewportChange = (event) => {
      setIsSidebarOpen(event.matches);
    };

    desktopQuery.addEventListener("change", handleViewportChange);
    return () => desktopQuery.removeEventListener("change", handleViewportChange);
  }, []);

  function closeSidebarOnMobileNavigation() {
    if (window.innerWidth <= 900) {
      setIsSidebarOpen(false);
    }
  }

  function togglePageTheme() {
    setDarkPage((current) => {
      const next = !current;
      localStorage.setItem("page-theme", next ? "dark" : "light");
      return next;
    });
  }

  return (
    <div className={`app-layout${DarkPage ? " page-dark" : ""}`}>
      <Navbar
        DarkPage={DarkPage}
        onToggleTheme={togglePageTheme}
        isSidebarOpen={isSidebarOpen}
        onToggleSidebar={() => setIsSidebarOpen((isOpen) => !isOpen)}
      />
      {isSidebarOpen && (
        <button
          className="sidebar-backdrop"
          type="button"
          aria-label="Close menu"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
      <Sidebar
        isOpen={isSidebarOpen}
        onNavigate={closeSidebarOnMobileNavigation}
      />
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
