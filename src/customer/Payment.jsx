import { openDemoCheckout as handlePayment } from "./checkout";

export default function Payment(){

  return(

    <button onClick={handlePayment}>
      Pay Now
    </button>

  );

}