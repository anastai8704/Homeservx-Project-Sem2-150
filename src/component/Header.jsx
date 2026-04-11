import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "../assets/css/header.css";

function Header() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [dashboardPath, setDashboardPath] = useState("/dashboard");
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userData = localStorage.getItem("user");

    if (token && userData) {
      setIsLoggedIn(true);

      const user = JSON.parse(userData);

      // 🔥 ROLE BASED DASHBOARD ROUTING
      switch (user.role) {
        case "admin":
          setDashboardPath("/dashboard");
          break;

        case "customer":
          setDashboardPath("/customerd");
          break;

        case "service_provider":
          setDashboardPath("/serviceproviderdashboard");
          break;

        case "worker":
          setDashboardPath("/workerd");
          break;

        default:
          setDashboardPath("/dashboard");
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    navigate("/LoginForm");
  };

  return (
    <>
      <header className="header-area header-sticky">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <nav className="main-nav">

                {/* Logo */}
                <Link to="/" className="logo"></Link>

                {/* Menu */}
                <ul className="nav">
                  <li><Link to="/">Home</Link></li>
                  <li><Link to="/category">Category</Link></li>
                  <li><Link to="/listing">Listing</Link></li>
                  <li><Link to="/contact">Contact Us</Link></li>

                  {/* 🔥 Dynamic Login/Profile */}
                  {isLoggedIn ? (
                    <li className="profile-menu">
                      <div className="profile-icon">
                        <i className="fa fa-user-circle"></i>
                      </div>

                      <ul>
                        <li>
                          <Link to={dashboardPath}>Dashboard</Link>
                        </li>
                        <li>
                          <span onClick={handleLogout} style={{ cursor: "pointer" }}>
                            Logout
                          </span>
                        </li>
                      </ul>
                    </li>
                  ) : (
                    <li>
                      <div className="main-white-button">
                        <Link to="/LoginForm">
                          <i className="fa fa-plus"></i> Login/SignUp
                        </Link>
                      </div>
                    </li>
                  )}
                </ul>

                <a className="menu-trigger">
                  <span>Menu</span>
                </a>

              </nav>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

export default Header;