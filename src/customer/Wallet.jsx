import { useEffect, useState } from "react";
import "../assets/css/wallet.css";
import DashboardSidebar from "../admin/DashboardSidebar";
import DashboardHeader from "../component/DashboardHeader";

function Wallet() {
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
        {/* Balance Cards */}
        <div className="balance-cards">
          <div className="balance-card primary">
            <div className="balance-label">Account Balance</div>
            <div className="balance-value">₹24,580</div>
            <div className="balance-change">+3.4%</div>
          </div>

          <div className="balance-card">
            <div className="balance-label">Service Wallet</div>
            <div className="balance-value"></div>
            <div className="balance-change positive">+1.2%</div>
          </div>

          <div className="balance-card">
            <div className="balance-label">Pending Earnings</div>
            <div className="balance-value">₹24,580</div>
            <div className="balance-change negative">-%</div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="action-buttons">
          <button className="action-btn primary">Send</button>
          <button className="action-btn">Receive</button>
          {/* <button className="action-btn">Swap</button> */}
        </div>

        {/* Wallet Content */}
        <div className="content-grid">
          {/* Wallet List */}
          <div className="wallet-list">
            <div className="wallet-item">
              <div className="wallet-icon btc"></div>
              <div className="wallet-info">
                <div className="wallet-name"></div>
                <div className="wallet-address">
                  bc1qxy2kgdygjrsqtzq2n0yrf2493p83
                </div>
              </div>
              <div className="wallet-balance">
                <div className="wallet-amount">0.85 BTC</div>
                <div className="wallet-usd">$19,200</div>
              </div>
            </div>

            <div className="wallet-item">
              <div className="wallet-icon eth">Ξ</div>
              <div className="wallet-info">
                <div className="wallet-name">Ethereum</div>
                <div className="wallet-address">
                  0x742d35Cc6634C0532925a3b844Bc454e
                </div>
              </div>
              <div className="wallet-balance">
                <div className="wallet-amount">12.4 ETH</div>
                <div className="wallet-usd">$5,380</div>
              </div>
            </div>
          </div>

          {/* QR Section */}
          <div className="qr-section">
            <div className="qr-code">
              <span>QR</span>
            </div>
            <div className="qr-address">
              bc1qxy2kgdygjrsqtzq2n0yrf2493p83
            </div>
            <div className="qr-actions">
              <button className="qr-btn primary">Copy</button>
              <button className="qr-btn">Share</button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Wallet;
