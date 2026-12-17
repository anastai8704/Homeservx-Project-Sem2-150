import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import {start,account,request,Payment} from './helpers/security.js';
const {default:razorpay}=await import('../config/razorpay.js');
const signed=(order,payment)=>crypto.createHmac('sha256',process.env.RAZORPAY_KEY_SECRET).update(order+'|'+payment).digest('hex');
test('Razorpay order ownership, server price, signature, capture and replay protection',async t=>{
 const ctx=await start();
 try{
  const a=await account('customer','payer'),b=await account('customer','other');
  const create=t.mock.method(razorpay.orders,'create',async options=>{assert.equal(options.amount,50000);assert.equal(options.currency,'INR');return{id:'order_ci',amount:50000,currency:'INR'};});
  const url='/api/payment/create-order',verify='/api/payment/verify';
  assert.equal((await request(ctx.base,url,{method:'POST',body:{amount:500}})).status,401);
  assert.equal((await request(ctx.base,url,{token:a.token,method:'POST',body:{amount:1}})).status,400);
  assert.equal(create.mock.callCount(),0);
  const order=await request(ctx.base,url,{token:a.token,method:'POST',body:{amount:500}});assert.equal(order.status,200);assert.equal((await order.json()).id,'order_ci');
  const stored=await Payment.findOne({orderId:'order_ci'});assert.equal(stored.status,'pending');assert.equal(stored.amount,500);
  const body={razorpay_order_id:'order_ci',razorpay_payment_id:'pay_ci',razorpay_signature:signed('order_ci','pay_ci')};
  let remote={id:'pay_ci',order_id:'order_ci',amount:50000,currency:'INR',status:'captured'};
  const fetchPayment=t.mock.method(razorpay.payments,'fetch',async()=>remote);
  assert.equal((await request(ctx.base,verify,{token:b.token,method:'POST',body})).status,404);
  assert.equal((await request(ctx.base,verify,{token:a.token,method:'POST',body:{...body,razorpay_signature:'0'.repeat(64)}})).status,400);
  assert.equal(fetchPayment.mock.callCount(),0);
  remote={...remote,amount:1};assert.equal((await request(ctx.base,verify,{token:a.token,method:'POST',body})).status,400);
  remote={...remote,amount:50000,status:'authorized'};assert.equal((await request(ctx.base,verify,{token:a.token,method:'POST',body})).status,409);
  assert.equal((await Payment.findById(stored._id)).status,'pending');
  remote={...remote,status:'captured'};
  const results=await Promise.all([request(ctx.base,verify,{token:a.token,method:'POST',body}),request(ctx.base,verify,{token:a.token,method:'POST',body})]);
  assert.deepEqual(results.map(x=>x.status),[200,200]);
  assert.equal(await Payment.countDocuments({orderId:'order_ci',status:'success',transactionId:'pay_ci'}),1);
  const replay=await request(ctx.base,verify,{token:a.token,method:'POST',body});assert.equal(replay.status,200);
  assert.equal((await request(ctx.base,verify,{token:a.token,method:'POST',body:{...body,razorpay_payment_id:'pay_other',razorpay_signature:signed('order_ci','pay_other')}})).status,409);
 }finally{await ctx.close();}
});
