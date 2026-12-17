import test from 'node:test';
import assert from 'node:assert/strict';
import jwt from 'jsonwebtoken';
import {start,account,request,User,issueToken} from './helpers/security.js';
const {default:ServiceProvider}=await import('../models/ServiceProvider.js');

test('Authentication, role checks, CORS, provider ownership and validated service input',async()=>{
 const ctx=await start();
 try{
  const customer=await account('customer','customer'),provider=await account('service_provider','provider'),admin=await account('admin','admin');
  const get=(path,token)=>request(ctx.base,path,{token});
  const post=(path,body,token)=>request(ctx.base,path,{method:'POST',body,token});
  const all='/api/serviceprovider/all',profile='/api/serviceprovider/create',add='/api/service/add';
  assert.equal((await get(all)).status,401);
  assert.equal((await get(all,customer.token)).status,403);
  assert.equal((await get(all,provider.token)).status,403);
  const fake=jwt.sign({id:String(customer.user._id),role:'admin'},'wrong-signing-key');
  assert.equal((await get(all,fake)).status,401);
  const spoof=issueToken({_id:customer.user._id,role:'admin'});
  assert.equal((await get(all,spoof)).status,403);
  assert.equal((await get(all,admin.token)).status,200);
  assert.equal((await request(ctx.base,'/api/service/all',{origin:'https://untrusted.example'})).status,403);
  const allowed=await request(ctx.base,'/api/service/all',{origin:'http://localhost:3000'});assert.equal(allowed.status,200);assert.equal(allowed.headers.get('access-control-allow-origin'),'http://localhost:3000');
  const signup='/api/auth/signup';
  assert.equal((await post(signup,{fullName:'Injected',email:'bad@example.invalid',password:'test-password-123',role:'admin'})).status,400);
  assert.equal((await post(signup,{fullName:'Injected',email:{$ne:null},password:'test-password-123',role:'customer'})).status,400);
  assert.equal((await post(signup,{fullName:'New User',email:'new@example.invalid',password:'test-password-123',role:'customer'})).status,201);
  const login=await post('/api/auth/login',{email:'new@example.invalid',password:'test-password-123'});assert.equal(login.status,200);assert.ok((await login.json()).token);
  assert.equal((await post(profile,{email:'other@example.invalid'},provider.token)).status,400);
  assert.equal((await post(profile,{email:'provider@example.invalid'},customer.token)).status,403);
  const created=await post(profile,{email:'provider@example.invalid',requestStatus:'accepted'},provider.token);assert.equal(created.status,201);const record=await created.json();assert.equal(record.requestStatus,'pending');
  assert.equal((await post(add,{serviceName:'Test',servicePrice:'100'},provider.token)).status,403);
  const legacy=await account('service_provider','legacy');
  await ServiceProvider.create({email:'legacy@example.invalid',requestStatus:'accepted'});
  assert.equal((await post(add,{serviceName:'Test',servicePrice:'100'},legacy.token)).status,403);
  const status='/api/serviceprovider/status/'+record._id;
  assert.equal((await request(ctx.base,status,{method:'PUT',token:customer.token,body:{status:'accepted'}})).status,403);
  assert.equal((await request(ctx.base,status,{method:'PUT',token:admin.token,body:{status:'wrong'}})).status,400);
  assert.equal((await request(ctx.base,status,{method:'PUT',token:admin.token,body:{status:'accepted'}})).status,200);
  assert.equal((await post(add,{serviceName:'Test',servicePrice:-1},provider.token)).status,400);
  assert.equal((await post(add,{serviceName:'Test',servicePrice:'100'},customer.token)).status,403);
  const service=await post(add,{serviceName:'Test',servicePrice:'100',providerId:customer.user._id},provider.token);assert.equal(service.status,201);assert.equal(String((await service.json()).service.providerId),String(provider.user._id));
  await User.updateOne({_id:admin.user._id},{$set:{role:'customer'}});
  assert.equal((await get(all,admin.token)).status,403);
 }finally{await ctx.close();}
});
