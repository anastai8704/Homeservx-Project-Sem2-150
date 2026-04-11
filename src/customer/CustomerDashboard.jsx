import React from "react";
import axios from "axios";

function CustomerDashboard() {

  const handlePayment = async () => {

    try {

      const order = await axios.post(
        "http://localhost:5000/api/payment/create-order",
        { amount: 500 }
      );

      const options = {
        key: "rzp_test_SNV7ldv6em1xXR",
        amount: order.data.amount,
        currency: "INR",
        order_id: order.data.id,

        handler: async function (response) {

          await axios.post(
            "http://localhost:5000/api/payment/verify",
            response
          );

          alert("Payment Successful");

        }
      };

      const rzp = new window.Razorpay(options);
      rzp.open();

    } catch (error) {

      console.log(error);

    }

  };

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