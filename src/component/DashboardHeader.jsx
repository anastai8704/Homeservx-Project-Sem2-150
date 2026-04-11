// src/admin/DashboardHeader.jsx
import { useEffect, useState } from "react";

import "../assets/css/dashboard-header.css";

function DashboardHeader() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  // Generate initials (Anas Ansari → AA)
  const getInitials = (name) => {
    if (!name) return "";
    return name
      .split(" ")
      .map(word => word[0])
      .join("")
      .toUpperCase();
  };

  return (
    <div className="header">
      <div className="header-left">
        <h1>Dashboard</h1>
        <p className="header-subtitle">
          Welcome back! Here's your portfolio overview.
        </p>
      </div>

      <div className="header-right">
        <button className="notification-btn">
          <span className="notification-badge">3</span>
        </button>

        {user && (
          <div className="user-menu">
            <div className="user-avatar">
              {getInitials(user.fullName)}
            </div>
            <div className="user-info">
              <span className="user-name">{user.fullName}</span>
              <span className="user-role">
                {user.role === "service_provider"
                  ? "Service Provider"
                  : "Customer"}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default DashboardHeader;