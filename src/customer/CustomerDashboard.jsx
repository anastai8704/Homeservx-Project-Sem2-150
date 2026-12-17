import React from "react";
import { openDemoCheckout } from "./checkout";

function CustomerDashboard() {

  const handlePayment = openDemoCheckout;

  return (

    <div style={{ padding: "40px" }}>

      <h1>Customer Dashboard</h1>

      <h3>AC Repair Service</h3>
      <p>Price: ₹500</p>

      <button onClick={handlePayment}>
        Pay Now
      </button>

    </div>

  );
}

export default CustomerDashboard;