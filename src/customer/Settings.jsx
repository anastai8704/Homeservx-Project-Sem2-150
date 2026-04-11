import { useEffect, useState } from "react";

import DashboardSidebar from "../admin/DashboardSidebar";
import DashboardHeader from "../component/DashboardHeader";

function Settings() {
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "dark"
  );

  /* ===============================
     Theme load + toggle
  =============================== */
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  /* ===============================
     Mobile sidebar toggle
  =============================== */
  useEffect(() => {
    const toggleBtn = document.getElementById("mobileMenuToggle");
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("sidebarOverlay");

    const toggleSidebar = () => {
      sidebar.classList.toggle("active");
      overlay.classList.toggle("active");
      toggleBtn.classList.toggle("active");
    };

    toggleBtn?.addEventListener("click", toggleSidebar);
    overlay?.addEventListener("click", toggleSidebar);

    return () => {
      toggleBtn?.removeEventListener("click", toggleSidebar);
      overlay?.removeEventListener("click", toggleSidebar);
    };
  }, []);

  return (
    <div className="dashboard">
      {/* Mobile Menu */}
      <button className="mobile-menu-toggle" id="mobileMenuToggle">
        <div className="hamburger">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </button>

      {/* Overlay */}
      <div className="sidebar-overlay" id="sidebarOverlay"></div>

      {/* Sidebar */}
      <DashboardSidebar />
      {/* Main Content */}
      <main className="main-content">
        {/* Header */}
        <DashboardHeader />

        {/* Settings Content */}
        <div className="content-grid">
          {/* Profile Settings */}
          <div className="card">
            <h2 className="card-title">Profile Information</h2>

            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                className="form-input"
                placeholder="Alex Morgan"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                className="form-input"
                placeholder="alex@email.com"
              />
            </div>

            <button className="action-btn primary">
              Save Changes
            </button>
          </div>

          {/* Security Settings */}
          <div className="card">
            <h2 className="card-title">Security</h2>

            <div className="form-group">
              <label className="form-label">Current Password</label>
              <input
                type="password"
                className="form-input"
                placeholder="********"
              />
            </div>

            <div className="form-group">
              <label className="form-label">New Password</label>
              <input
                type="password"
                className="form-input"
                placeholder="New password"
              />
            </div>

            <button className="action-btn">
              Update Password
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Settings;
