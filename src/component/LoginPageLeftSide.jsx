import { useEffect } from "react";

import "../assets/css/loginLeftSide.css";

function LoginPageLeftSide() {
  return (
    <>
      {/* Left Side - Branding */}
      <div className="auth-branding">
        <div className="branding-content">
          <div className="branding-logo">HSX</div>

          <h1 className="branding-title">HomeServeX</h1>

          <p className="branding-subtitle">
            Your trusted platform for booking reliable home services anytime,
            anywhere.
          </p>

          <div className="branding-features">
            <div className="branding-feature">
              <div className="feature-icon">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#1c1c1e"
                  strokeWidth="2"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </div>
              Verified professionals with secure bookings
            </div>

            <div className="branding-feature">
              <div className="feature-icon">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#1c1c1e"
                  strokeWidth="2"
                >
                  <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                </svg>
              </div>
              Real-time service availability and instant updates
            </div>

            <div className="branding-feature">
              <div className="feature-icon">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#1c1c1e"
                  strokeWidth="2"
                >
                  <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
                  <line x1="1" y1="10" x2="23" y2="10" />
                </svg>
              </div>
              Easy payments and service tracking in one place
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default LoginPageLeftSide;