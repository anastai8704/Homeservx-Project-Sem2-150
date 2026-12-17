import assert from 'node:assert/strict';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
process.env.JWT_SECRET='ci-test-only-random-looking-signing-key-27d2c9d3';
process.env.RAZORPAY_KEY_ID='rzp_test_ci_placeholder';
process.env.RAZORPAY_KEY_SECRET='ci-only-not-a-real-secret';
process.env.CORS_ORIGINS='http://localhost:3000';
const {createApp}=await import('../../app.js');
const {default:User}=await import('../../models/User.js');
const {default:Payment}=await import('../../models/Payment.js');
const {default:ServiceProvider}=await import('../../models/ServiceProvider.js');
const {issueToken}=await import('../../middleware/security.js');
export {User,Payment,issueToken};
export async function start(){
 const uri=process.env.HSX_TEST_MONGO_URI;
 assert.ok(uri&&/^mongodb:\/\/127\.0\.0\.1(?::\d+)?\//.test(uri),'Local MongoDB test URI required');
 await mongoose.connect(uri,{dbName:'homeservx_security_ci_'+process.pid});
 await Promise.all([User.init(),Payment.init(),ServiceProvider.init()]);
 const app=createApp();const server=app.listen(0,'127.0.0.1');
 await new Promise((resolve,reject)=>{if(server.listening)resolve();else{server.once('listening',resolve);server.once('error',reject);}});
 const base='http://127.0.0.1:'+server.address().port;
 return {base,async close(){await new Promise(resolve=>server.close(resolve));await mongoose.connection.dropDatabase();await mongoose.disconnect();}};
}
export async function account(role,suffix){
 const user=await User.create({fullName:'CI '+role,email:suffix+'@example.invalid',password:await bcrypt.hash('test-password-123',4),role});
 return {user,token:issueToken(user)};
}
export function request(base,path,{token,method='GET',body,origin,form}={}){
 const headers={};if(token)headers.Authorization='Bearer '+token;if(origin)headers.Origin=origin;
 if(body!==undefined)headers['Content-Type']='application/json';
 return fetch(base+path,{method,headers,body:form??(body===undefined?undefined:JSON.stringify(body))});
}
