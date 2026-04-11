// src/admin/Sidebar.jsx
import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import "../assets/css/dashboardSidebar.css";
import MainContent from "./MainContent";


function ServiceProviderDashboardSidebar() {
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "dark"
  );

  /* ===============================
     Theme Load + Toggle
  =============================== */
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  /* ===============================
     Mobile Sidebar Toggle
  =============================== */
  useEffect(() => {
    const toggleBtn = document.getElementById("mobileMenuToggle");
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("sidebarOverlay");

    const toggleSidebar = () => {
      sidebar?.classList.toggle("active");
      overlay?.classList.toggle("active");
      toggleBtn?.classList.toggle("active");
    };

    toggleBtn?.addEventListener("click", toggleSidebar);
    overlay?.addEventListener("click", toggleSidebar);

    return () => {
      toggleBtn?.removeEventListener("click", toggleSidebar);
      overlay?.removeEventListener("click", toggleSidebar);
    };
  }, []);

  return (
    <aside className="sidebar" id="sidebar">
      {/* Logo */}
      <div className="">
        <Link to="/"><div className="logo-icon">HSX</div></Link>
        <span className="logo-text">HomeServeX</span>
      </div>

      {/* Main Menu */}
      <nav className="nav-section">
        <div className="nav-label">Main Menu</div>

        <a
          className="nav-item active"
          onClick={() => (window.location.href = "/ServiceProviderDashboard")}
        >
          Dashboard
        </a>

        <a
          className="nav-item"
          onClick={() => (window.location.href = "/ServiceProviderProfile")}
        >
          Profile
        </a>
         <a
          className="nav-item"
          onClick={() => (window.location.href = "/uploadfile")}
        >
          file upload
        </a>
        <a
          className="nav-item"
          onClick={() => (window.location.href = "/addservice")}
        >
          Add Service
        </a>
      </nav>

      {/* Account Menu */}
      <nav className="nav-section">
        <div className="nav-label">Account</div>




      </nav>

      {/* Footer */}
      <div className="sidebar-footer">
        <a
          className="nav-item"
          style={{ color: "red" }}
          onClick={() => (window.location.href = "/loginform")}
        >
          Logout
        </a>
        <div className="theme-toggle" onClick={toggleTheme}>
          <div className="theme-toggle-label">
            {theme === "dark" ? "Light Mode" : "Dark Mode"}

          </div>
          <div className="theme-switch"></div>
        </div>
      </div>
    </aside>
  );
}

export default ServiceProviderDashboardSidebar;