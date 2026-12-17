import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../assets/css/loginForm.css";
import Footer from "./Footer";
import Header from "./Header";
import LoginPageLeftSide from "./LoginPageLeftSide"

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await fetch(`${import.meta.env.VITE_API_URL || "http://localhost:5000/api"}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    const data = await response.json();

    if (response.ok) {
      // ✅ session storage
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      navigate("/"); // ✅ redirect to Home.jsx
    } else {
      alert(data.message);
    }
  };

  return (
    <>
      <Header />
      {/* <LoginPageLeftSide /> */}
      <div className="login-page">
        <div className="login-card">
          <form className="login-form" onSubmit={handleSubmit}>
            
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <div className="input-wrapper">
                <span className="icon">✉️</span>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <div className="input-wrapper">
                <span className="icon">🔒</span>
                <input
                  type="password"
                  name="password"
                  placeholder="Enter your password"
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <button className="login-btn">Sign In</button>

            <p className="footer-text">
              Don&apos;t have an account? <Link to="/SignUpForm">signup</Link>
            </p>
          </form>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Login;