import React, { useState } from "react";
import axios from "axios";
import "../assets/css/ServiceProviderProfile.css";
import ServiceProviderDashboardSidebar from "./ServiceProviderDashboardSidebar";
import DashboardHeader from "../component/DashboardHeader";

const ServiceProviderProfile = () => {

  const [formData, setFormData] = useState({
    email: "",
    phone: "",
    experience: "",
    description: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    workingDays: "",
    workingHours: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/serviceprovider/create", {
        ...formData,
        requestStatus: "pending"
      });

      alert("Profile submitted successfully!");

    } catch (error) {
      console.error(error);
      alert("Error saving profile");
    }
  };

  return (
    <>
      <ServiceProviderDashboardSidebar />
      <main className="main-content">
        <DashboardHeader />

        <div className="form-page">
          <h2 className="page-title">Service Provider Profile</h2>

          <form className="form-container" onSubmit={handleSubmit}>

            {/* NEW EMAIL FIELD */}
            <input
              type="email"
              name="email"
              placeholder="Enter Email"
              onChange={handleChange}
              required
            />

            <div className="form-grid">
              <input
                type="text"
                name="phone"
                placeholder="Phone Number"
                onChange={handleChange}
              />

              <input
                type="text"
                name="experience"
                placeholder="Experience (Years)"
                onChange={handleChange}
              />
            </div>

            <textarea
              name="description"
              placeholder="Service Description"
              onChange={handleChange}
            ></textarea>

            <textarea
              name="address"
              placeholder="Full Address"
              onChange={handleChange}
            ></textarea>

            <div className="form-grid">
              <input
                type="text"
                name="city"
                placeholder="City"
                onChange={handleChange}
              />

              <input
                type="text"
                name="state"
                placeholder="State"
                onChange={handleChange}
              />

              <input
                type="text"
                name="pincode"
                placeholder="Pincode"
                onChange={handleChange}
              />

              <input
                type="text"
                name="workingDays"
                placeholder="Working Days (Mon-Sat)"
                onChange={handleChange}
              />

              <input
                type="text"
                name="workingHours"
                placeholder="Working Hours (9AM - 6PM)"
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="submit-btn">
              Create Profile
            </button>

          </form>
        </div>
      </main>
    </>
  );
};

export default ServiceProviderProfile;