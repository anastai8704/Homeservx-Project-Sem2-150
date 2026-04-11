import React, { useEffect, useState } from "react";
import axios from "axios";

function Services() {

  const [services, setServices] = useState([]);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/service/all"
      );
      setServices(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleBookNow = (serviceId) => {
    alert("Booking Service ID: " + serviceId);
  };

  return (
    <div className="container mt-5">

      <h2 className="text-center mb-4">Our Services</h2>

      <div className="row">

        {services.map((service) => (
          
          <div className="col-md-4 mb-4" key={service._id}>
            
            <div className="card h-100 shadow">

              {/* If you later add service image, replace src */}
              <img
                src="https://via.placeholder.com/300x200"
                className="card-img-top"
                alt="Service"
              />

              <div className="card-body d-flex flex-column">

                <h5 className="card-title">
                  {service.serviceName}
                </h5>

                <p className="card-text">
                  {service.description}
                </p>

                <p>
                  <strong>Price:</strong> ₹{service.servicePrice}
                </p>

                <p>
                  <strong>Category:</strong> {service.category}
                </p>

                <p>
                  <strong>Duration:</strong> {service.duration} Hours
                </p>

                <button
                  className="btn btn-primary mt-auto"
                  onClick={() => handleBookNow(service._id)}
                >
                  Book Now
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Services;