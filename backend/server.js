import 'dotenv/config';
import mongoose from 'mongoose';
import dns from 'node:dns';
import Payment from './models/Payment.js';
import ServiceProvider from './models/ServiceProvider.js';
import {createApp} from './app.js';

try {
  const app=createApp();
  dns.setServers(['1.1.1.1','8.8.8.8']);
  await mongoose.connect(process.env.MONGO_URI);
  await Promise.all([Payment.init(),ServiceProvider.init()]); // Ensure uniqueness indexes before serving requests.
  console.log('MongoDB Connected');
  const port=process.env.PORT||5000;
  app.listen(port,()=>console.log('Server running on port '+port));
}catch(error){console.error('Server startup failed:',error.name||'Error');await mongoose.disconnect().catch(()=>{});process.exitCode=1;}
