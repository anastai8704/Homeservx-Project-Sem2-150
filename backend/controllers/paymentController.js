import razorpay from '../config/razorpay.js';
import crypto from 'node:crypto';
import Payment from '../models/Payment.js';
import {moneyField} from '../middleware/security.js';

// Existing AC-repair demonstration has a fixed server-side price.
// No general booking/checkout pricing model exists in this academic project.
const DEMO_AMOUNT_MINOR=50000;
const validId=(v,prefix)=>typeof v==='string'&&new RegExp('^'+prefix+'[A-Za-z0-9_]{1,80}$').test(v);
export const createOrder=async(req,res,next)=>{
  try {
    if(req.body?.amount!==undefined && moneyField(req.body.amount)!==DEMO_AMOUNT_MINOR)return res.status(400).json({message:'Invalid service amount'});
    const order=await razorpay.orders.create({amount:DEMO_AMOUNT_MINOR,currency:'INR',receipt:'hsx_'+crypto.randomBytes(12).toString('hex')});
    if(!validId(order.id,'order_')||order.amount!==DEMO_AMOUNT_MINOR||order.currency!=='INR')return res.status(502).json({message:'Invalid payment gateway response'});
    await Payment.create({orderId:order.id,userId:req.user.id,amount:DEMO_AMOUNT_MINOR/100,amountMinor:DEMO_AMOUNT_MINOR,currency:'INR',status:'pending'});
    res.json({...order,key_id:process.env.RAZORPAY_KEY_ID});
  }catch(error){next(error);}
};
export const verifyPayment=async(req,res,next)=>{
  try {
    const {razorpay_order_id:orderId,razorpay_payment_id:paymentId,razorpay_signature:signature}=req.body||{};
    if(!validId(orderId,'order_')||!validId(paymentId,'pay_')||typeof signature!=='string'||!/^[a-fA-F0-9]{64}$/.test(signature))return res.status(400).json({message:'Payment Failed'});
    const order=await Payment.findOne({orderId,userId:req.user.id});
    if(!order)return res.status(404).json({message:'Order not found'});
    const expected=crypto.createHmac('sha256',process.env.RAZORPAY_KEY_SECRET).update(order.orderId+'|'+paymentId).digest();
    if(!crypto.timingSafeEqual(expected,Buffer.from(signature,'hex')))return res.status(400).json({message:'Payment Failed'});
    if(order.status==='success')return order.transactionId===paymentId?res.json({message:'Payment Verified'}):res.status(409).json({message:'Order already paid'});
    if(order.status!=='pending')return res.status(409).json({message:'Order unavailable'});
    const remote=await razorpay.payments.fetch(paymentId);
    if(remote.id!==paymentId||remote.order_id!==order.orderId||remote.amount!==order.amountMinor||remote.currency!==order.currency)return res.status(400).json({message:'Payment details do not match order'});
    if(remote.status!=='captured')return res.status(409).json({message:'Payment not captured yet; contact support before paying again'});
    const updated=await Payment.findOneAndUpdate({_id:order._id,status:'pending'},{$set:{transactionId:paymentId,status:'success'}},{new:true,runValidators:true});
    if(!updated){const latest=await Payment.findById(order._id);if(latest?.status!=='success'||latest.transactionId!==paymentId)return res.status(409).json({message:'Order already processed'});}
    res.json({message:'Payment Verified'});
  }catch(error){if(error.code===11000)return res.status(409).json({message:'Payment already recorded'});next(error);}
};
