import { useEffect, useState } from "react";

import "../assets/css/dashboard1.css";

import DashboardSidebar from "./DashboardSidebar";
import DashboardHeader from "../component/DashboardHeader";

function Dashboard() {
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


  /* ===============================
     Mobile Sidebar Toggle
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
      {/* Mobile Menu Button */}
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
        {/* Content */}
        <div className="content-wrapper">
          <div className="content-left">
            <div className="charts-grid">
              <div className="card chart-card">
                <h2 className="card-title">Service Overview</h2>
                <div className="chart-container">
                  <p style={{ opacity: 0.6 }}>
                    (Chart placeholder – integrate later)
                  </p>
                </div>
              </div>

              <div className="card chart-card">
                <h2 className="card-title">Job Requests Trend</h2>
                <div className="chart-container">
                  <p style={{ opacity: 0.6 }}>
                    (Chart placeholder – integrate later)
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="content-right">
            <div className="stat-card primary">
              <div className="stat-label">Total Earnings</div>
              <div className="stat-value">₹48,250</div>
            </div>

            <div className="stat-card">
              <div className="stat-label">Today's Jobs</div>
              <div className="stat-value">+12</div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;




