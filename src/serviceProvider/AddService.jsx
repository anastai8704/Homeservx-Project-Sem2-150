import React, { useState } from "react";
import axios from "axios";
import "../assets/css/addservice.css";
import ServiceProviderDashboardSidebar from "./ServiceProviderDashboardSidebar";
import DashboardHeader from "../component/DashboardHeader";

const AddService = () => {

  const [formData, setFormData] = useState({
    serviceName: "",
    servicePrice: "",
    description: "",
    category: "",
    duration: ""
  });

  // Handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/service/add",
        formData
      );

      alert("Service Added Successfully");
      console.log(res.data);

    } catch (error) {
      console.error(error);
      alert("Error adding service");
    }
  };

  return (
    <>
      <ServiceProviderDashboardSidebar />
      <main className="main-content">
        <DashboardHeader />

        <div className="form-page">
          <h2 className="page-title">Add New Service</h2>

          <form className="form-container" onSubmit={handleSubmit}>

            <div className="form-grid">
              <input
                type="text"
                name="serviceName"
                placeholder="Service Name"
                onChange={handleChange}
              />

              <input
                type="number"
                name="servicePrice"
                placeholder="Service Price (₹)"
                onChange={handleChange}
              />
            </div>

            <textarea
              name="description"
              placeholder="Service Description"
              onChange={handleChange}
            ></textarea>

            <div className="form-grid">
              <input
                type="text"
                name="category"
                placeholder="Category"
                onChange={handleChange}
              />

              <input
                type="text"
                name="duration"
                placeholder="Estimated Duration (Hours)"
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="submit-btn">
              Add Service
            </button>

          </form>
        </div>
      </main>
    </>
  );
};

export default AddService;