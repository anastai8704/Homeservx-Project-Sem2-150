import axios from "axios";

const handlePayment = async () => {

  const order = await axios.post(
    "http://localhost:5000/api/payment/create-order",
    { amount: 500 }
  );

  const options = {

    key: "rzp_test_SNV7ldv6em1xXR",  // 🔴 yaha apni KEY_ID dalni hai

    amount: order.data.amount,
    currency: "INR",
    order_id: order.data.id,
    name: "HomeServeX",
    description: "Service Payment",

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

};

export default function Payment(){

  return(

    <button onClick={handlePayment}>
      Pay Now
    </button>

  );

}