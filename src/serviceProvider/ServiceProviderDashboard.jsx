import { useEffect, useState } from "react";

import "../assets/css/dashboard1.css";

import ServiceProviderDashboardSidebar from "./ServiceProviderDashboardSidebar";
import DashboardHeader from "../component/DashboardHeader";
import MainContent from "./MainContent";
import SpDashboardChart from "./SpDashboardChart";

function ServiceProviderDashboard() {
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
         
         <ServiceProviderDashboardSidebar />

      {/* Main Content */}
      <main className="main-content">
        {/* Header */}
        <DashboardHeader />
        {/* Content */}
        
        <MainContent />
        
      </main>
    </div>
  );
}

export default ServiceProviderDashboard;




