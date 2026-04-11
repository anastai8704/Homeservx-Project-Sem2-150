import React, { useEffect, useState } from "react";
import axios from "axios";
import ServiceProviderDashboardSidebar from "./DashboardSidebar";
import DashboardHeader from "../component/DashboardHeader";
import "../assets/css/AdminRequests.css";

const AdminRequests = () => {

    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchRequests();
    }, []);

    const fetchRequests = async () => {
        try {
            setLoading(true);
            const res = await axios.get("http://localhost:5000/api/serviceprovider/all");
            setRequests(res.data);
        } catch (error) {
            console.error(error);
            alert("Error fetching requests");
        } finally {
            setLoading(false);
        }
    };

    const updateStatus = async (id, status) => {
        try {
            await axios.put(
                `http://localhost:5000/api/serviceprovider/status/${id}`,
                { status }
            );

            fetchRequests(); // refresh list
        } catch (error) {
            console.error(error);
            alert("Error updating status");
        }
    };

    return (
        <>
            <ServiceProviderDashboardSidebar />
            <main className="main-content">
                <DashboardHeader />
                <div className="admin-container">
                    <h2 className="admin-title">Service Provider Requests</h2>

                    {loading && <p>Loading...</p>}

                    <div className="requests-grid">
                        {requests.map((req) => (
                            <div className="request-card" key={req._id}>

                                <div className="card-header">
                                    <h3>{req.email}</h3>
                                    <span className={`status-badge ${req.requestStatus}`}>
                                        {req.requestStatus}
                                    </span>
                                </div>

                                <div className="card-body">
                                    <p><strong>Phone:</strong> {req.phone}</p>
                                    <p><strong>Experience:</strong> {req.experience} years</p>
                                    <p><strong>City:</strong> {req.city}</p>
                                    <p><strong>Applied On:</strong> {new Date(req.createdAt).toLocaleString()}</p>
                                </div>

                                {req.requestStatus === "pending" && (
                                    <div className="card-actions">
                                        <button
                                            className="accept-btn"
                                            onClick={() => updateStatus(req._id, "accepted")}
                                        >
                                            Accept
                                        </button>

                                        <button
                                            className="reject-btn"
                                            onClick={() => updateStatus(req._id, "rejected")}
                                        >
                                            Reject
                                        </button>
                                    </div>
                                )}

                            </div>
                        ))}
                    </div>
                </div>

            </main>
        </>
    );
};

export default AdminRequests;