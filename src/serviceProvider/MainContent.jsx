import React from "react";
import "../assets/css/servicemaincontain.css";
import SpDashboardChart from "./SpDashboardChart";

const ProviderDashboard = () => {
    return (
        <div className="">

            {/* Stats Cards */}
            <div className="stats-container">
                <div className="stat-card orange">
                    <h3>Total Earnings</h3>
                    <h2>₹48,250</h2>
                </div>

                <div className="stat-card">
                    <h3>Today's Jobs</h3>
                    <h2>+12</h2>
                </div>

                <div className="stat-card">
                    <h3>Pending Requests</h3>
                    <h2>5</h2>
                </div>

                <div className="stat-card">
                    <h3>Completed Jobs</h3>
                    <h2>124</h2>
                </div>
            </div>
            <SpDashboardChart />
            {/* Active Jobs */}
            <div className="section-card">
                <h3>Active Jobs</h3>
                <div className="job-item">
                    <p>Home Cleaning - Andheri</p>
                    <span className="status active">In Progress</span>
                </div>

                <div className="job-item">
                    <p>Plumbing Repair - Bandra</p>
                    <span className="status pending">Pending</span>
                </div>
            </div>

            {/* Reviews */}
            <div className="section-card">
                <h3>Recent Reviews</h3>
                <div className="review-item">
                    <p>⭐ ⭐ ⭐ ⭐ ⭐</p>
                    <span>Great service! Very professional.</span>
                </div>

                <div className="review-item">
                    <p>⭐ ⭐ ⭐ ⭐</p>
                    <span>Good work and on time.</span>
                </div>
            </div>
        </div>


    );
};

export default ProviderDashboard;