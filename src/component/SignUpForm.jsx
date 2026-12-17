import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "./Footer";
import Header from "./Header";
import "../assets/css/signup.css";

function Signup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    role: "customer",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await fetch(`${import.meta.env.VITE_API_URL || "http://localhost:5000/api"}/auth/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    const data = await response.json();

    if (response.ok) {
      alert("Signup successful. Please login.");
      navigate("/loginform"); // ✅ redirect to login
    } else {
      alert(data.message);
    }
  };

  return (
    <>
      <Header />
      <div className="signup-page">
        <div className="signup-card">
          <form className="signup-form" onSubmit={handleSubmit}>

            {/* Full Name */}
            <div className="signup-group">
              <label className="signup-label">Full Name</label>
              <div className="signup-input-wrap">
                <span className="signup-icon">👤</span>
                <input
                  type="text"
                  name="fullName"
                  placeholder="Enter your full name"
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div className="signup-group">
              <label className="signup-label">Email Address</label>
              <div className="signup-input-wrap">
                <span className="signup-icon">✉️</span>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div className="signup-group">
              <label className="signup-label">Password</label>
              <div className="signup-input-wrap">
                <span className="signup-icon">🔒</span>
                <input
                  type="password"
                  name="password"
                  placeholder="Create a password"
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Role Selection */}
            <div className="signup-group">
              <label className="signup-label">Register As</label>
              <div className="signup-input-wrap">
                <select
                  name="role"
                  className="signup-select"
                  onChange={handleChange}
                >
                  <option value="customer">Customer</option>
                  <option value="service_provider">Service Provider</option>
                </select>
              </div>
            </div>

            {/* Terms */}
            <div className="signup-row">
              <label className="signup-check">
                <input type="checkbox" required />
                I agree to the <span>Terms & Conditions</span>
              </label>
            </div>

            {/* Button */}
            <button className="signup-btn">Create Account</button>
          </form>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Signup;