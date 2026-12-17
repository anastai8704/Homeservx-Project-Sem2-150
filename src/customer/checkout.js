import api from '../api';
export async function openDemoCheckout(){
  try {
    const {data:order}=await api.post('/payment/create-order',{amount:500});
    if(!window.Razorpay)throw new Error('Payment checkout unavailable');
    const checkout=new window.Razorpay({
      key:order.key_id,amount:order.amount,currency:order.currency,order_id:order.id,name:'HomeServeX',description:'Service Payment',
      handler:async response=>{
        try{await api.post('/payment/verify',response);alert('Payment Successful');}
        catch(error){alert(error.response?.data?.message||'Payment verification incomplete. Contact support before paying again.');}
      }
    });
    checkout.open();
  }catch(error){alert(error.response?.data?.message||error.message||'Unable to start payment');}
}
